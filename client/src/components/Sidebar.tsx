import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { LayoutDashboard, FolderKanban, LogOut, Settings, Sparkles, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location === path || location.startsWith(`${path}/`);

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col sticky top-0">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="font-bold text-xl tracking-tight">Adra Dynamic UI</h1>
        </div>
      </div>

      <div className="flex-1 px-4 py-6 space-y-2">
        <Link href="/dashboard" className="w-full">
          <div className={`
            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors
            ${isActive('/dashboard') 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
          `}>
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </div>
        </Link>
        <Link href="/projects" className="w-full">
          <div className={`
            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors
            ${isActive('/projects') 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
          `}>
            <FolderKanban className="w-5 h-5" />
            <span>Projects</span>
          </div>
        </Link>
        <Link href="/reports" className="w-full">
          <div className={`
            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors
            ${isActive('/reports') 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'}
          `}>
            <BarChart3 className="w-5 h-5" />
            <span>Reports</span>
          </div>
        </Link>
      </div>

      <div className="p-4 border-t border-border mt-auto">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          {user?.profileImageUrl && (
            <img src={user.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
          )}
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:border-destructive/30 hover:bg-destructive/5"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
