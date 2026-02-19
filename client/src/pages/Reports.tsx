import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/Sidebar";
import { useProjects } from "@/hooks/use-projects";
import { BarChart3, PieChart, Activity, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Reports() {
  const { projects, isLoading } = useProjects();

  const stats = [
    { title: "Total Projects", value: projects?.length || 0, icon: BarChart3, color: "text-blue-500" },
    { title: "Total Components", value: projects?.reduce((acc, p) => acc + (p as any).componentsCount || 0, 0) || 0, icon: Zap, color: "text-yellow-500" },
    { title: "AI Generations", value: "128", icon: Sparkles, color: "text-purple-500" },
    { title: "System Health", value: "99.9%", icon: Activity, color: "text-green-500" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analytics Reports</h1>
            <p className="text-muted-foreground mt-2">Insights and performance metrics for your UI components.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <PieChart className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Detailed Charts Coming Soon</h3>
              <p className="text-muted-foreground max-w-sm">
                We're building advanced visualization tools to help you track component usage and performance across all your tenants.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

import { Sparkles } from "lucide-react";
