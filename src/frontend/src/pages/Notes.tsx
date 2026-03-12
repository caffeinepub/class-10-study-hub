import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateNote,
  useDeleteNote,
  useGetNotes,
  useUpdateNote,
} from "@/hooks/useQueries";
import { BookOpen, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Note } from "../backend.d";

const SUBJECTS = [
  "All",
  "Math",
  "Science",
  "English",
  "Social Studies",
  "Hindi",
  "Other",
];

const SUBJECT_STYLES: Record<string, string> = {
  Math: "subject-math",
  Science: "subject-science",
  English: "subject-english",
  "Social Studies": "subject-social",
  Hindi: "subject-hindi",
  Other: "subject-other",
};

const SAMPLE_NOTES: Array<
  Partial<Note> & {
    id: bigint;
    title: string;
    content: string;
    subject: string;
    createdAt: bigint;
  }
> = [
  {
    id: BigInt(-1),
    title: "Quadratic Equations — Key Formulas",
    content:
      "Quadratic formula: x = (-b ± √(b²-4ac)) / 2a\nDiscriminant D = b²-4ac\n• D > 0: two distinct real roots\n• D = 0: one repeated root\n• D < 0: no real roots",
    subject: "Math",
    createdAt: BigInt(Date.now() - 86400000),
    updatedAt: BigInt(Date.now() - 86400000),
  },
  {
    id: BigInt(-2),
    title: "Laws of Motion — Newton",
    content:
      "1st Law: An object at rest stays at rest unless acted upon by a force.\n2nd Law: F = ma (Force = mass × acceleration)\n3rd Law: Every action has an equal and opposite reaction.",
    subject: "Science",
    createdAt: BigInt(Date.now() - 172800000),
    updatedAt: BigInt(Date.now() - 172800000),
  },
  {
    id: BigInt(-3),
    title: "The Road Not Taken — Poem Summary",
    content:
      "Robert Frost's poem about choices in life. The speaker stands at a fork in the road and chooses the less-travelled path. Theme: individuality and the impact of choices. Key line: 'Two roads diverged in a wood, and I— I took the one less traveled by.'",
    subject: "English",
    createdAt: BigInt(Date.now() - 259200000),
    updatedAt: BigInt(Date.now() - 259200000),
  },
];

function formatDate(ts: bigint): string {
  const ms = Number(ts);
  if (ms > 1e15) {
    return new Date(ms / 1_000_000).toLocaleDateString();
  }
  return new Date(ms).toLocaleDateString();
}

export default function Notes() {
  const { data: backendNotes = [], isLoading } = useGetNotes();
  const createNote = useCreateNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  const [activeSubject, setActiveSubject] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [form, setForm] = useState({ title: "", content: "", subject: "Math" });

  const allNotes =
    backendNotes.length > 0
      ? backendNotes
      : (SAMPLE_NOTES as unknown as Note[]);
  const isUsingSampleData = backendNotes.length === 0;

  const filtered = allNotes.filter((n) => {
    const matchSubject = activeSubject === "All" || n.subject === activeSubject;
    const matchSearch =
      !searchQuery ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSubject && matchSearch;
  });

  const openCreate = () => {
    setEditingNote(null);
    setForm({ title: "", content: "", subject: "Math" });
    setDialogOpen(true);
  };

  const openEdit = (note: Note) => {
    setEditingNote(note);
    setForm({
      title: note.title,
      content: note.content,
      subject: note.subject,
    });
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (isUsingSampleData && !editingNote) {
      toast.info("Connect to save real notes!");
      setDialogOpen(false);
      return;
    }
    try {
      if (editingNote) {
        await updateNote.mutateAsync({ id: editingNote.id, ...form });
        toast.success("Note updated!");
      } else {
        await createNote.mutateAsync(form);
        toast.success("Note created!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (note: Note) => {
    if (isUsingSampleData) {
      toast.info("Connect to manage real notes!");
      return;
    }
    try {
      await deleteNote.mutateAsync(note.id);
      toast.success("Note deleted");
    } catch {
      toast.error("Failed to delete note");
    }
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            My Notes
          </h1>
          <p className="text-sm text-muted-foreground">
            {allNotes.length} notes across{" "}
            {new Set(allNotes.map((n) => n.subject)).size} subjects
          </p>
        </div>
        <Button
          onClick={openCreate}
          data-ocid="notes.add_button"
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          New Note
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-ocid="notes.search_input"
        />
      </div>

      {/* Subject Filter Tabs */}
      <Tabs value={activeSubject} onValueChange={setActiveSubject}>
        <TabsList className="flex flex-wrap h-auto gap-1 bg-muted p-1 overflow-x-auto">
          {SUBJECTS.map((s) => (
            <TabsTrigger
              key={s}
              value={s}
              data-ocid="notes.filter.tab"
              className="text-xs"
            >
              {s}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Notes Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          data-ocid="notes.empty_state"
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="bg-primary/10 p-5 rounded-full mb-4">
            <BookOpen className="h-10 w-10 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-lg text-foreground mb-1">
            No notes yet
          </h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Start capturing your study notes. Click &quot;New Note&quot; to get
            started!
          </p>
        </motion.div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((note, idx) => (
              <motion.div
                key={String(note.id)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05 }}
                data-ocid={`notes.item.${idx + 1}`}
              >
                <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
                  <CardContent className="p-5 flex flex-col gap-3 h-full">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-foreground line-clamp-1 flex-1">
                        {note.title}
                      </h3>
                      <Badge
                        variant="outline"
                        className={`text-xs shrink-0 border ${SUBJECT_STYLES[note.subject] || "subject-other"}`}
                      >
                        {note.subject}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-3 flex-1 whitespace-pre-line">
                      {note.content}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs text-muted-foreground">
                        {formatDate(note.createdAt)}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEdit(note)}
                          data-ocid={`notes.edit_button.${idx + 1}`}
                          className="h-8 w-8 p-0"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(note)}
                          data-ocid={`notes.delete_button.${idx + 1}`}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editingNote ? "Edit Note" : "Create New Note"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                placeholder="Note title..."
                value={form.title}
                onChange={(e) =>
                  setForm((p) => ({ ...p, title: e.target.value }))
                }
                data-ocid="notes.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-subject">Subject</Label>
              <Select
                value={form.subject}
                onValueChange={(v) => setForm((p) => ({ ...p, subject: v }))}
              >
                <SelectTrigger data-ocid="notes.select" id="note-subject">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Math",
                    "Science",
                    "English",
                    "Social Studies",
                    "Hindi",
                    "Other",
                  ].map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note-content">Content</Label>
              <Textarea
                id="note-content"
                placeholder="Write your notes here..."
                value={form.content}
                onChange={(e) =>
                  setForm((p) => ({ ...p, content: e.target.value }))
                }
                rows={6}
                data-ocid="notes.textarea"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="notes.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={createNote.isPending || updateNote.isPending}
              data-ocid="notes.submit_button"
            >
              {editingNote ? "Save Changes" : "Create Note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
