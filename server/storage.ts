import { db } from "./db";
import {
  users, projects, components, generations,
  type User, type InsertUser,
  type Project, type InsertProject,
  type Component, type InsertComponent,
  type Generation, type InsertGeneration
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Projects
  getProject(id: number): Promise<Project | undefined>;
  getProjectsByUser(userId: string): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, project: Partial<InsertProject>): Promise<Project>;
  deleteProject(id: number): Promise<void>;

  // Components
  getComponent(id: number): Promise<Component | undefined>;
  getComponentsByProject(projectId: number): Promise<Component[]>;
  createComponent(component: InsertComponent): Promise<Component>;
  updateComponent(id: number, component: Partial<InsertComponent>): Promise<Component>;
  deleteComponent(id: number): Promise<void>;

  // Generations
  getGenerationsByComponent(componentId: number): Promise<Generation[]>;
  createGeneration(generation: InsertGeneration): Promise<Generation>;
}

export class DatabaseStorage implements IStorage {
  // Projects
  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getProjectsByUser(userId: string): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.userId, userId)).orderBy(desc(projects.createdAt));
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db.insert(projects).values(insertProject).returning();
    return project;
  }

  async updateProject(id: number, updates: Partial<InsertProject>): Promise<Project> {
    const [project] = await db.update(projects).set(updates).where(eq(projects.id, id)).returning();
    return project;
  }

  async deleteProject(id: number): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  // Components
  async getComponent(id: number): Promise<Component | undefined> {
    const [component] = await db.select().from(components).where(eq(components.id, id));
    return component;
  }

  async getComponentsByProject(projectId: number): Promise<Component[]> {
    return await db.select().from(components).where(eq(components.projectId, projectId)).orderBy(desc(components.createdAt));
  }

  async createComponent(insertComponent: InsertComponent): Promise<Component> {
    const [component] = await db.insert(components).values(insertComponent).returning();
    return component;
  }

  async updateComponent(id: number, updates: Partial<InsertComponent>): Promise<Component> {
    const [component] = await db.update(components).set(updates).where(eq(components.id, id)).returning();
    return component;
  }

  async deleteComponent(id: number): Promise<void> {
    await db.delete(components).where(eq(components.id, id));
  }

  // Generations
  async getGenerationsByComponent(componentId: number): Promise<Generation[]> {
    return await db.select().from(generations).where(eq(generations.componentId, componentId)).orderBy(desc(generations.createdAt));
  }

  async createGeneration(insertGeneration: InsertGeneration): Promise<Generation> {
    const [generation] = await db.insert(generations).values(insertGeneration).returning();
    return generation;
  }
}

export const storage = new DatabaseStorage();
