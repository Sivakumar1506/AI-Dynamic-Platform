import { z } from 'zod';
import { insertProjectSchema, insertComponentSchema, projects, components, generations } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  projects: {
    list: {
      method: 'GET' as const,
      path: '/api/projects' as const,
      responses: {
        200: z.array(z.custom<typeof projects.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/projects' as const,
      input: insertProjectSchema,
      responses: {
        201: z.custom<typeof projects.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/projects/:id' as const,
      responses: {
        200: z.custom<typeof projects.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/projects/:id' as const,
      input: insertProjectSchema.partial(),
      responses: {
        200: z.custom<typeof projects.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/projects/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
  },
  components: {
    list: {
      method: 'GET' as const,
      path: '/api/projects/:projectId/components' as const,
      responses: {
        200: z.array(z.custom<typeof components.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/components' as const,
      input: insertComponentSchema,
      responses: {
        201: z.custom<typeof components.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/components/:id' as const,
      responses: {
        200: z.custom<typeof components.$inferSelect>(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/components/:id' as const,
      input: insertComponentSchema.partial(),
      responses: {
        200: z.custom<typeof components.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/components/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
        401: errorSchemas.unauthorized,
      },
    },
    generate: {
      method: 'POST' as const,
      path: '/api/components/generate' as const,
      input: z.object({
        projectId: z.number(),
        name: z.string(),
        prompt: z.string(),
      }),
      responses: {
        201: z.custom<typeof components.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
        401: errorSchemas.unauthorized,
      },
    },
    modify: {
      method: 'POST' as const,
      path: '/api/components/:id/modify' as const,
      input: z.object({
        prompt: z.string(),
        currentCode: z.string(),
      }),
      responses: {
        200: z.custom<typeof components.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
        401: errorSchemas.unauthorized,
      },
    },
  },
  generations: {
    list: {
      method: 'GET' as const,
      path: '/api/components/:componentId/generations' as const,
      responses: {
        200: z.array(z.custom<typeof generations.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

// ============================================
// TYPE HELPERS
// ============================================
export type ProjectInput = z.infer<typeof api.projects.create.input>;
export type ComponentInput = z.infer<typeof api.components.create.input>;
export type GenerateComponentInput = z.infer<typeof api.components.generate.input>;
export type ModifyComponentInput = z.infer<typeof api.components.modify.input>;
