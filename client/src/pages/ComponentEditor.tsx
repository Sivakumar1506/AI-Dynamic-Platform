import { Sidebar } from "@/components/Sidebar";
import { CodeBlock } from "@/components/CodeBlock";
import { useComponent, useModifyComponent } from "@/hooks/use-components";
import { Link, useRoute } from "wouter";
import { useState } from "react";
import { ArrowLeft, Loader2, Sparkles, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

export default function ComponentEditor() {
  const [match, params] = useRoute("/components/:id");
  const componentId = parseInt(params?.id || "0");
  const { data: component, isLoading } = useComponent(componentId);
  const modifyComponent = useModifyComponent();
  const [prompt, setPrompt] = useState("");

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <main className="flex-1 p-8">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="grid grid-cols-3 gap-8 h-full">
            <Skeleton className="col-span-2 h-[500px] rounded-xl" />
            <Skeleton className="col-span-1 h-[300px] rounded-xl" />
          </div>
        </main>
      </div>
    );
  }

  if (!component) return <div>Component not found</div>;

  const handleModify = () => {
    if (!prompt.trim()) return;
    modifyComponent.mutate({
      componentId: component.id,
      prompt,
      currentCode: component.code,
    }, {
      onSuccess: () => {
        setPrompt("");
      }
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-hidden flex flex-col h-screen">
        <div className="flex items-center gap-4 mb-6 shrink-0">
          <Link href={`/projects/${component.projectId}`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">{component.name}</h1>
            <p className="text-sm text-muted-foreground">Generated from prompt: "{component.prompt}"</p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden min-h-0 pb-6">
          {/* Code Viewer */}
          <div className="lg:col-span-2 flex flex-col min-h-0 bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-3 border-b border-border bg-muted/30 flex items-center justify-between">
              <span className="text-xs font-mono text-muted-foreground">{component.name}.tsx</span>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#1e1e1e]">
              <CodeBlock code={component.code} className="h-full border-none rounded-none" />
            </div>
          </div>

          {/* AI Modification Panel */}
          <div className="lg:col-span-1 flex flex-col gap-4 min-h-0">
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="font-semibold">Modify with AI</h3>
              </div>
              
              <div className="flex-1 flex flex-col gap-4">
                <Textarea 
                  placeholder="Describe changes... e.g. 'Make the button larger and change the background to blue'"
                  className="flex-1 resize-none"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <Button 
                  onClick={handleModify} 
                  disabled={modifyComponent.isPending || !prompt.trim()}
                  className="w-full gap-2"
                >
                  {modifyComponent.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Modifying...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" /> Apply Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 text-sm text-blue-600/80">
              <p className="font-medium mb-1">Pro Tip</p>
              <p>Be specific about which parts of the component you want to change. The AI considers the existing code context.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
