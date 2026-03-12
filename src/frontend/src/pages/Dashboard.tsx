import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetNotes } from "@/hooks/useQueries";
import { useGetChatHistory } from "@/hooks/useQueries";
import {
  BookOpen,
  Bot,
  Calculator,
  FileText,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const SUBJECTS = [
  { name: "Mathematics", key: "Math", color: "subject-math", icon: "∑" },
  { name: "Science", key: "Science", color: "subject-science", icon: "⚗️" },
  { name: "English", key: "English", color: "subject-english", icon: "📖" },
  {
    name: "Social Studies",
    key: "Social Studies",
    color: "subject-social",
    icon: "🌍",
  },
  { name: "Hindi", key: "Hindi", color: "subject-hindi", icon: "🪔" },
  { name: "Other", key: "Other", color: "subject-other", icon: "📚" },
];

const QUICK_TIPS = [
  "Consistency beats intensity — study 2 hours daily rather than 10 hours on weekends.",
  "Use the Pomodoro technique: 25 min study, 5 min break.",
  "Revise notes within 24 hours to retain 80% more information.",
  "Attempt last year papers to understand the exam pattern.",
];

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { data: notes = [] } = useGetNotes();
  const { data: chatHistory = [] } = useGetChatHistory();

  const subjectCounts = SUBJECTS.map((s) => ({
    ...s,
    count: notes.filter((n) => n.subject === s.key).length,
  }));

  const tip = QUICK_TIPS[new Date().getDate() % QUICK_TIPS.length];

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl overflow-hidden gradient-hero text-white p-6 md:p-10"
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/generated/study-hero.dim_1200x400.png"
            alt="Study banner"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-yellow-300" />
            <span className="text-sm font-medium text-white/80">
              Class 10 Study Hub
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Welcome, Class 10 Student! 🎓
          </h1>
          <p className="text-white/80 text-lg max-w-lg">
            Your all-in-one study companion — take notes, solve doubts with AI,
            and crunch numbers with ease.
          </p>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Total Notes",
            value: notes.length,
            icon: FileText,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "AI Questions",
            value: chatHistory.length,
            icon: Bot,
            color: "text-violet-600",
            bg: "bg-violet-50",
          },
          {
            label: "Subjects",
            value: subjectCounts.filter((s) => s.count > 0).length,
            icon: BookOpen,
            color: "text-green-600",
            bg: "bg-green-50",
          },
          {
            label: "Study Streak",
            value: "7 days",
            icon: TrendingUp,
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`${stat.bg} p-2.5 rounded-xl`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <div className="text-xl font-display font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-lg font-display font-semibold mb-3 text-foreground">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            className="border-0 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            onClick={() => onNavigate("notes")}
          >
            <CardContent className="p-6 flex flex-col items-start gap-3">
              <div className="bg-blue-100 p-3 rounded-xl group-hover:bg-blue-200 transition-colors">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  My Notes
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Create and organise your study notes by subject
                </p>
              </div>
              <Button size="sm" variant="outline" className="mt-1">
                Open Notes →
              </Button>
            </CardContent>
          </Card>

          <Card
            className="border-0 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            onClick={() => onNavigate("ai")}
          >
            <CardContent className="p-6 flex flex-col items-start gap-3">
              <div className="bg-violet-100 p-3 rounded-xl group-hover:bg-violet-200 transition-colors">
                <Bot className="h-6 w-6 text-violet-600" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  AI Tutor
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Ask any doubt and get instant, detailed explanations
                </p>
              </div>
              <Button size="sm" variant="outline" className="mt-1">
                Ask a Doubt →
              </Button>
            </CardContent>
          </Card>

          <Card
            className="border-0 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group"
            onClick={() => onNavigate("calculator")}
          >
            <CardContent className="p-6 flex flex-col items-start gap-3">
              <div className="bg-green-100 p-3 rounded-xl group-hover:bg-green-200 transition-colors">
                <Calculator className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">
                  Calculator
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Scientific calculator for complex math problems
                </p>
              </div>
              <Button size="sm" variant="outline" className="mt-1">
                Open Calculator →
              </Button>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Subject Overview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-lg font-display font-semibold mb-3 text-foreground">
          Subjects
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {subjectCounts.map((subject) => (
            <Card
              key={subject.key}
              className="border-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{subject.icon}</span>
                  <span className="font-medium text-sm text-foreground">
                    {subject.name}
                  </span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {subject.count} notes
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Daily Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="border-0 shadow-sm bg-gradient-to-r from-violet-50 to-indigo-50">
          <CardContent className="p-5 flex gap-3 items-start">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="font-display font-semibold text-sm text-primary mb-1">
                Study Tip of the Day
              </h3>
              <p className="text-sm text-foreground/80">{tip}</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
