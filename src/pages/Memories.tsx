import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, BookOpen, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

type Memory = {
  id: string;
  content: string;
  mood: string;
  date: Date;
};

const MOOD_EMOJIS: Record<string, string> = {
  happy: "😊",
  calm: "😌",
  sad: "😢",
  anxious: "😰",
  angry: "😤",
  grateful: "🙏",
  excited: "🤩",
  confused: "😵‍💫",
};

const SAMPLE_MEMORIES: Memory[] = [
  {
    id: "1",
    content: "Today I realized that small moments of kindness from strangers can completely shift my mood. A barista complimented my jacket and it made my entire morning brighter.",
    mood: "grateful",
    date: new Date(2026, 1, 23),
  },
  {
    id: "2",
    content: "Had a tough conversation with a friend. It hurt, but I think we both needed to be honest. Growth isn't always comfortable.",
    mood: "calm",
    date: new Date(2026, 1, 22),
  },
  {
    id: "3",
    content: "I couldn't stop worrying about the presentation tomorrow. Took a walk and it helped a bit. Need to remember — I've done this before and survived.",
    mood: "anxious",
    date: new Date(2026, 1, 21),
  },
];

const Memories = () => {
  const [memories, setMemories] = useState<Memory[]>(SAMPLE_MEMORIES);
  const [isWriting, setIsWriting] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [newMood, setNewMood] = useState("calm");

  const handleSave = () => {
    if (!newContent.trim()) return;
    const memory: Memory = {
      id: Date.now().toString(),
      content: newContent.trim(),
      mood: newMood,
      date: new Date(),
    };
    setMemories((prev) => [memory, ...prev]);
    setNewContent("");
    setNewMood("calm");
    setIsWriting(false);
  };

  return (
    <div className="container max-w-3xl py-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Your Memories</h1>
          <p className="text-muted-foreground">A safe place for your thoughts</p>
        </div>
        <Button onClick={() => setIsWriting(true)} className="rounded-full gap-2" disabled={isWriting}>
          <Plus className="h-4 w-4" />
          Dump a Thought
        </Button>
      </div>

      {/* New Memory Form */}
      <AnimatePresence>
        {isWriting && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  What's on your mind?
                </h3>
                <button onClick={() => setIsWriting(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Let it all out... no judgment here."
                rows={4}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 resize-none mb-4"
                autoFocus
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">How are you feeling?</span>
                  <div className="flex gap-1">
                    {Object.entries(MOOD_EMOJIS).map(([mood, emoji]) => (
                      <button
                        key={mood}
                        onClick={() => setNewMood(mood)}
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-lg transition-all ${
                          newMood === mood
                            ? "bg-accent ring-2 ring-primary scale-110"
                            : "hover:bg-muted"
                        }`}
                        title={mood}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <Button onClick={handleSave} disabled={!newContent.trim()} className="rounded-full">
                  Save Memory
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Memory List */}
      <div className="space-y-4">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="card-hover rounded-2xl border border-border/50 bg-card p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                {format(memory.date, "MMM d, yyyy")}
              </div>
              <span className="text-xl" title={memory.mood}>
                {MOOD_EMOJIS[memory.mood] || "😐"}
              </span>
            </div>
            <p className="text-sm leading-relaxed">{memory.content}</p>
          </motion.div>
        ))}

        {memories.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Heart className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium mb-1">No memories yet</p>
            <p className="text-sm">Start dumping your thoughts — it feels good.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Memories;
