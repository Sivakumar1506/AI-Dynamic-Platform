import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type Component, type InsertComponent, type GenerateComponentRequest, type ModifyComponentRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useComponents(projectId: number) {
  return useQuery({
    queryKey: [api.components.list.path, projectId],
    queryFn: async () => {
      const url = buildUrl(api.components.list.path, { projectId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch components");
      return api.components.list.responses[200].parse(await res.json());
    },
    enabled: !!projectId,
  });
}

export function useComponent(id: number) {
  return useQuery({
    queryKey: [api.components.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.components.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch component");
      return api.components.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateComponent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertComponent) => {
      const res = await fetch(api.components.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create component");
      return api.components.create.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.components.list.path, variables.projectId] });
      toast({
        title: "Component created",
        description: "Added successfully.",
      });
    },
  });
}

export function useGenerateComponent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: GenerateComponentRequest) => {
      const res = await fetch(api.components.generate.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Generation failed");
      }
      return api.components.generate.responses[201].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.components.list.path, variables.projectId] });
      toast({
        title: "Component Generated",
        description: "AI has crafted your UI component.",
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useModifyComponent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ componentId, ...data }: ModifyComponentRequest) => {
      const url = buildUrl(api.components.modify.path, { id: componentId });
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Modification failed");
      return api.components.modify.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.components.get.path, data.id] });
      queryClient.invalidateQueries({ queryKey: [api.components.list.path, data.projectId] });
      toast({
        title: "Component Updated",
        description: "AI has applied your changes.",
      });
    },
  });
}

export function useDeleteComponent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, projectId }: { id: number; projectId: number }) => {
      const url = buildUrl(api.components.delete.path, { id });
      const res = await fetch(url, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete component");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.components.list.path, variables.projectId] });
      toast({
        title: "Component deleted",
        description: "Removed successfully.",
      });
    },
  });
}
