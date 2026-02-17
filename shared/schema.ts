import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";
export * from "./models/chat";

// === TABLE DEFINITIONS ===

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  userId: text("user_id").notNull(), // References users.id (which is text/uuid)
  createdAt: timestamp("created_at").defaultNow(),
});

export const components = pgTable("components", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  name: text("name").notNull(),
  code: text("code").notNull(), // The React component code
  prompt: text("prompt"), // The prompt used to generate the initial code
  isShared: boolean("is_shared").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const generations = pgTable("generations", {
  id: serial("id").primaryKey(),
  componentId: integer("component_id").notNull(),
  prompt: text("prompt").notNull(),
  code: text("code").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === RELATIONS ===

export const projectsRelations = relations(projects, ({ one, many }) => ({
  components: many(components),
}));

export const componentsRelations = relations(components, ({ one, many }) => ({
  project: one(projects, {
    fields: [components.projectId],
    references: [projects.id],
  }),
  generations: many(generations),
}));

export const generationsRelations = relations(generations, ({ one }) => ({
  component: one(components, {
    fields: [generations.componentId],
    references: [components.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertProjectSchema = createInsertSchema(projects).omit({ id: true, createdAt: true, userId: true });
export const insertComponentSchema = createInsertSchema(components).omit({ id: true, createdAt: true });
export const insertGenerationSchema = createInsertSchema(generations).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===

// Base types
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Component = typeof components.$inferSelect;
export type InsertComponent = z.infer<typeof insertComponentSchema>;

export type Generation = typeof generations.$inferSelect;
export type InsertGeneration = z.infer<typeof insertGenerationSchema>;

// Request types
export type CreateProjectRequest = InsertProject;
export type UpdateProjectRequest = Partial<InsertProject>;

export type CreateComponentRequest = InsertComponent;
export type UpdateComponentRequest = Partial<InsertComponent>;
export type GenerateComponentRequest = {
  projectId: number;
  name: string;
  prompt: string;
};
export type ModifyComponentRequest = {
  componentId: number;
  prompt: string;
  currentCode: string;
};

// Response types
export type ProjectResponse = Project;
export type ComponentResponse = Component;
export type GenerationResponse = Generation;

export type ProjectsListResponse = Project[];
export type ComponentsListResponse = Component[];
