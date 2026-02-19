import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Sparkles, Zap } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="py-6 px-4 sm:px-8 border-b border-border/40 backdrop-blur-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">Adra Dynamic UI</span>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <Link href="/dashboard">
                <Button>Go to Dashboard</Button>
              </Link>
            ) : (
              <a href="/api/login">
                <Button>Sign In</Button>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col pt-32">
        <section className="px-4 sm:px-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Build React UI <br/>
              <span className="text-gradient">at lightspeed.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Generate production-ready React components with AI. Describe what you need, and get clean, accessible code in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={user ? "/dashboard" : "/api/login"}>
                <Button size="lg" className="h-14 px-8 text-lg gap-2 shadow-xl shadow-primary/20">
                  {user ? "Enter Dashboard" : "Get Started Free"} <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                View Examples
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Abstract visual decoration */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[100px]" />
            
            <div className="relative bg-[#1e1e1e] rounded-xl shadow-2xl border border-white/10 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-white/40 font-mono ml-2">PricingCard.tsx</div>
              </div>
              <div className="p-6 font-mono text-sm text-blue-300">
                <p><span className="text-purple-400">export function</span> <span className="text-yellow-300">PricingCard</span>() {'{'}</p>
                <p className="pl-4 text-white/80">return (</p>
                <p className="pl-8 text-white/80">&lt;div className="p-6 rounded-xl border..."&gt;</p>
                <p className="pl-12 text-white/80">&lt;h3 className="text-2xl font-bold"&gt;Pro Plan&lt;/h3&gt;</p>
                <p className="pl-12 text-white/80">&lt;span className="text-4xl"&gt;$29&lt;/span&gt;</p>
                <p className="pl-12 text-white/80">&lt;Button variant="primary"&gt;Subscribe&lt;/Button&gt;</p>
                <p className="pl-8 text-white/80">&lt;/div&gt;</p>
                <p className="pl-4 text-white/80">);</p>
                <p>{'}'}</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="mt-32 px-4 sm:px-8 max-w-7xl mx-auto w-full pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Powered Generation</h3>
              <p className="text-muted-foreground">Describe your component in plain English and let our advanced models write the code.</p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Clean React Code</h3>
              <p className="text-muted-foreground">Get production-ready TypeScript/React code using Tailwind CSS and shadcn/ui.</p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Iteration</h3>
              <p className="text-muted-foreground">Modify components instantly by chatting with the AI to refine styles and logic.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
