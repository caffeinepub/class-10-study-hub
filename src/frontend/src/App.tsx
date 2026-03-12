import { Toaster } from "@/components/ui/sonner";
import AITutor from "@/pages/AITutor";
import CalcPage from "@/pages/Calculator";
import Dashboard from "@/pages/Dashboard";
import Notes from "@/pages/Notes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Bot, Calculator, FileText, LayoutDashboard } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

const TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard_tab",
  },
  { id: "notes", label: "Notes", icon: FileText, ocid: "nav.notes_tab" },
  { id: "ai", label: "AI Tutor", icon: Bot, ocid: "nav.ai_tab" },
  {
    id: "calculator",
    label: "Calculator",
    icon: Calculator,
    ocid: "nav.calculator_tab",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-border shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="gradient-hero p-2 rounded-xl">
              <span className="text-white font-display font-bold text-lg">
                📚
              </span>
            </div>
            <div>
              <h2 className="font-display font-bold text-foreground text-sm leading-tight">
                Class 10
              </h2>
              <p className="text-xs text-muted-foreground">Study Hub</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              data-ocid={tab.ocid}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4 shrink-0" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-20 bg-white border-b border-border px-4 py-3 flex items-center gap-3">
          <div className="gradient-hero p-1.5 rounded-lg">
            <span className="text-white text-sm">📚</span>
          </div>
          <h1 className="font-display font-bold text-foreground">
            Class 10 Study Hub
          </h1>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "dashboard" && (
                <Dashboard onNavigate={(t) => setActiveTab(t as TabId)} />
              )}
              {activeTab === "notes" && <Notes />}
              {activeTab === "ai" && <AITutor />}
              {activeTab === "calculator" && <CalcPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <nav className="md:hidden sticky bottom-0 z-20 bg-white border-t border-border flex">
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              data-ocid={tab.ocid}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                activeTab === tab.id ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <tab.icon
                className={`h-5 w-5 transition-transform ${activeTab === tab.id ? "scale-110" : ""}`}
              />
              <span className={activeTab === tab.id ? "font-semibold" : ""}>
                {tab.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
