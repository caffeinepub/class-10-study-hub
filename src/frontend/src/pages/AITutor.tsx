import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAskQuestion,
  useClearChatHistory,
  useGetChatHistory,
} from "@/hooks/useQueries";
import { Bot, Send, Sparkles, Trash2, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const SUGGESTED_QUESTIONS = [
  "Explain the Pythagoras theorem with an example",
  "What is photosynthesis and how does it work?",
  "What are Newton's three laws of motion?",
  "Explain the water cycle in detail",
  "What is the difference between mitosis and meiosis?",
  "How do I solve quadratic equations?",
  "What caused the First World War?",
  "Explain the carbon cycle",
];

export default function AITutor() {
  const { data: history = [], isLoading } = useGetChatHistory();
  const askQuestion = useAskQuestion();
  const clearHistory = useClearChatHistory();
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const isPending = askQuestion.isPending;

  // biome-ignore lint/correctness/useExhaustiveDependencies: history and isPending are intentional scroll triggers
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isPending]);

  const handleSend = async () => {
    const q = input.trim();
    if (!q) return;
    setInput("");
    try {
      await askQuestion.mutateAsync(q);
    } catch {
      toast.error("Failed to get answer. Please try again.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = async () => {
    try {
      await clearHistory.mutateAsync();
      toast.success("Chat history cleared");
    } catch {
      toast.error("Failed to clear history");
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] min-h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-violet-100 p-2.5 rounded-xl">
            <Bot className="h-5 w-5 text-violet-600" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">
              AI Tutor
            </h1>
            <p className="text-xs text-muted-foreground">
              Ask any doubt — get instant explanations
            </p>
          </div>
        </div>
        {history.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleClear}
            disabled={clearHistory.isPending}
            data-ocid="ai.clear_button"
            className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        )}
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 pr-2">
        <div className="space-y-4 pb-4">
          {isLoading ? (
            <div className="space-y-3" data-ocid="ai.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton
                  key={i}
                  className="h-16 w-3/4"
                  style={{ marginLeft: i % 2 === 0 ? "auto" : "0" }}
                />
              ))}
            </div>
          ) : history.length === 0 && !isPending ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="ai.empty_state"
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="gradient-hero p-5 rounded-full mb-4">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                Hi! I&apos;m your AI Tutor
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                Ask me anything about your Class 10 subjects — Math, Science,
                English, Social Studies, or Hindi.
              </p>
              <div className="mt-6 w-full max-w-sm">
                <p className="text-xs text-muted-foreground mb-2 font-medium">
                  Quick questions:
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
                    <button
                      type="button"
                      key={q}
                      onClick={() => setInput(q)}
                      className="text-xs bg-primary/10 text-primary rounded-full px-3 py-1.5 hover:bg-primary/20 transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <AnimatePresence initial={false}>
              {history.map((msg) => (
                <motion.div
                  key={String(msg.id)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex justify-end">
                    <div className="flex items-end gap-2 max-w-[80%]">
                      <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-2.5 text-sm">
                        {msg.question}
                      </div>
                      <div className="bg-primary/20 p-1.5 rounded-full shrink-0">
                        <User className="h-3.5 w-3.5 text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="flex items-end gap-2 max-w-[85%]">
                      <div className="bg-violet-100 p-1.5 rounded-full shrink-0">
                        <Bot className="h-3.5 w-3.5 text-violet-600" />
                      </div>
                      <div className="bg-white border border-border rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm text-foreground whitespace-pre-wrap shadow-xs">
                        {msg.answer}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}

          {isPending && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              data-ocid="ai.loading_state"
              className="flex justify-start"
            >
              <div className="flex items-end gap-2">
                <div className="bg-violet-100 p-1.5 rounded-full">
                  <Bot className="h-3.5 w-3.5 text-violet-600" />
                </div>
                <div className="bg-white border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-xs">
                  <div className="flex gap-1.5 items-center">
                    <span className="text-xs text-muted-foreground">
                      Thinking
                    </span>
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-violet-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Number.POSITIVE_INFINITY,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {history.length > 0 && (
        <div className="py-2 flex gap-2 overflow-x-auto">
          {SUGGESTED_QUESTIONS.slice(0, 3).map((q) => (
            <button
              type="button"
              key={q}
              onClick={() => setInput(q)}
              className="text-xs bg-secondary text-secondary-foreground rounded-full px-3 py-1.5 hover:bg-accent whitespace-nowrap transition-colors shrink-0"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <div className="pt-3 border-t border-border">
        <div className="flex gap-2 items-end">
          <Textarea
            placeholder="Ask your doubt..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            className="resize-none flex-1"
            data-ocid="ai.input"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isPending}
            data-ocid="ai.submit_button"
            className="h-[68px] px-4"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 pl-1">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
