import { Sidebar } from "@/components/Sidebar";
import { GenerateComponentDialog } from "@/components/GenerateComponentDialog";
import { useComponents, useDeleteComponent } from "@/hooks/use-components";
import { useProject } from "@/hooks/use-projects";
import { Link, useRoute } from "wouter";
import { format } from "date-fns";
import { Code, MoreVertical, Trash2, ArrowLeft, Loader2, Play } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetails() {
  const [match, params] = useRoute("/projects/:id");
  const projectId = parseInt(params?.id || "0");
  const { data: project, isLoading: isProjectLoading } = useProject(projectId);
  const { data: components, isLoading: isComponentsLoading } = useComponents(projectId);
  const deleteComponent = useDeleteComponent();

  if (isProjectLoading || isComponentsLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <main className="flex-1 p-8">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skeleton className="h-48 rounded-xl" />
            <Skeleton className="h-48 rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (!project) return <div>Project not found</div>;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex flex-col gap-6 mb-8">
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm font-medium w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
              <p className="text-muted-foreground mt-1 max-w-2xl">{project.description}</p>
            </div>
            <GenerateComponentDialog projectId={projectId} />
          </div>
        </div>

        {components?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[50vh] border-2 border-dashed border-border rounded-2xl bg-card/50">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Code className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">No components yet</h3>
            <p className="text-muted-foreground mt-2 mb-6">Generate your first component using AI.</p>
            <GenerateComponentDialog projectId={projectId} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {components?.map((component) => (
              <div 
                key={component.id} 
                className="group relative bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <Code className="w-5 h-5 text-indigo-500" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-muted-foreground hover:text-foreground">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem 
                        className="text-destructive focus:text-destructive cursor-pointer"
                        onClick={() => deleteComponent.mutate({ id: component.id, projectId })}
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete Component
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <Link href={`/components/${component.id}`} className="block flex-1 cursor-pointer">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{component.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-3 bg-muted/50 p-2 rounded-md font-mono mb-4">
                    {component.prompt}
                  </p>
                </Link>

                <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(component.createdAt!), 'MMM d, HH:mm')}
                  </span>
                  <Link href={`/components/${component.id}`}>
                    <Button size="sm" variant="secondary" className="gap-2">
                      <Play className="w-3 h-3" /> View Code
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
