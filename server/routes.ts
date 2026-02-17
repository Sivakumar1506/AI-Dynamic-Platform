import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { openai } from "./replit_integrations/audio/client"; // Re-using openai client from audio integration (same config)
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const userId = (req.user as any).claims.sub;
    const projects = await storage.getProjectsByUser(userId);
    res.json(projects);
  });

  app.post(api.projects.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const userId = (req.user as any).claims.sub;
    const input = api.projects.create.input.parse(req.body);
    const project = await storage.createProject({ ...input, userId });
    res.status(201).json(project);
  });

  app.get(api.projects.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const project = await storage.getProject(Number(req.params.id));
    if (!project) return res.status(404).send();
    // Ideally check ownership here
    res.json(project);
  });

  app.put(api.projects.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const input = api.projects.update.input.parse(req.body);
    const project = await storage.updateProject(Number(req.params.id), input);
    res.json(project);
  });

  app.delete(api.projects.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    await storage.deleteProject(Number(req.params.id));
    res.status(204).send();
  });

  // Components
  app.get(api.components.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const components = await storage.getComponentsByProject(Number(req.params.projectId));
    res.json(components);
  });

  app.post(api.components.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const input = api.components.create.input.parse(req.body);
    const component = await storage.createComponent(input);
    res.status(201).json(component);
  });

  app.get(api.components.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const component = await storage.getComponent(Number(req.params.id));
    if (!component) return res.status(404).send();
    res.json(component);
  });

  app.put(api.components.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const input = api.components.update.input.parse(req.body);
    const component = await storage.updateComponent(Number(req.params.id), input);
    res.json(component);
  });

  app.delete(api.components.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    await storage.deleteComponent(Number(req.params.id));
    res.status(204).send();
  });

  // AI Generation
  app.post(api.components.generate.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const { projectId, name, prompt } = req.body;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          {
            role: "system",
            content: "You are an expert React developer. Generate a functional React component based on the user's prompt. Return ONLY the code, no markdown, no explanations. The code should be a single file component. Use 'lucide-react' for icons if needed. Use 'shadcn/ui' components if applicable (assume they are available in '@/components/ui'). Style with Tailwind CSS."
          },
          {
            role: "user",
            content: `Create a component named '${name}' with the following requirements: ${prompt}`
          }
        ],
      });

      const code = response.choices[0].message.content || "// Failed to generate code";
      
      // Clean up code (remove markdown code blocks if present)
      const cleanCode = code.replace(/```tsx?/g, "").replace(/```/g, "").trim();

      const component = await storage.createComponent({
        projectId,
        name,
        code: cleanCode,
        prompt,
      });

      await storage.createGeneration({
        componentId: component.id,
        prompt,
        code: cleanCode,
      });

      res.status(201).json(component);
    } catch (error) {
      console.error("AI Generation failed:", error);
      res.status(500).json({ message: "Failed to generate component" });
    }
  });

  app.post(api.components.modify.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const { prompt, currentCode } = req.body;
    const componentId = Number(req.params.id);

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          {
            role: "system",
            content: "You are an expert React developer. Modify the existing React component based on the user's prompt. Return ONLY the updated code, no markdown, no explanations. Maintain existing functionality unless asked to change it."
          },
          {
            role: "user",
            content: `Here is the current code:\n${currentCode}\n\nModification request: ${prompt}`
          }
        ],
      });

      const code = response.choices[0].message.content || currentCode;
      const cleanCode = code.replace(/```tsx?/g, "").replace(/```/g, "").trim();

      const component = await storage.updateComponent(componentId, {
        code: cleanCode,
        prompt: prompt, // Update last prompt
      });

      await storage.createGeneration({
        componentId,
        prompt,
        code: cleanCode,
      });

      res.json(component);
    } catch (error) {
      console.error("AI Modification failed:", error);
      res.status(500).json({ message: "Failed to modify component" });
    }
  });

  // Generations List
  app.get(api.generations.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).send();
    const generations = await storage.getGenerationsByComponent(Number(req.params.componentId));
    res.json(generations);
  });

  return httpServer;
}
