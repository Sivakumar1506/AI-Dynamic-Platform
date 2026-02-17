import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useGenerateComponent } from "@/hooks/use-components";
import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";

interface GenerateComponentDialogProps {
  projectId: number;
}

export function GenerateComponentDialog({ projectId }: GenerateComponentDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [prompt, setPrompt] = useState("");
  const generateComponent = useGenerateComponent();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateComponent.mutate(
      { projectId, name, prompt },
      {
        onSuccess: () => {
          setOpen(false);
          setName("");
          setPrompt("");
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg text-white">
          <Wand2 className="w-4 h-4" /> AI Generate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Generate UI Component</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Component Name</Label>
            <Input
              id="name"
              placeholder="e.g. PricingCard"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prompt">AI Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="Describe your component... e.g. A modern pricing card with a highlighted 'Pro' plan, checkmarks for features, and a gradient CTA button."
              className="h-32"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={generateComponent.isPending} className="bg-indigo-600 hover:bg-indigo-700">
              {generateComponent.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Magic...
                </>
              ) : (
                "Generate Component"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
