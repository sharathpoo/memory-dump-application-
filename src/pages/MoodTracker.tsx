import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, Smile, Heart } from "lucide-react";

const MOODS = [
  { key: "happy", emoji: "😊", label: "Happy", color: "hsl(45, 100%, 60%)" },
  { key: "calm", emoji: "😌", label: "Calm", color: "hsl(195, 60%, 60%)" },
  { key: "sad", emoji: "😢", label: "Sad", color: "hsl(220, 40%, 60%)" },
  { key: "anxious", emoji: "😰", label: "Anxious", color: "hsl(15, 80%, 60%)" },
  { key: "angry", emoji: "😤", label: "Angry", color: "hsl(0, 70%, 55%)" },
];

const SAMPLE_DATA = [
  { day: "Mon", mood: "happy", value: 4 },
  { day: "Tue", mood: "calm", value: 3 },
  { day: "Wed", mood: "anxious", value: 2 },
  { day: "Thu", mood: "sad", value: 1 },
  { day: "Fri", mood: "calm", value: 3 },
  { day: "Sat", mood: "happy", value: 5 },
  { day: "Sun", mood: "happy", value: 4 },
];

const getColor = (mood: string) => MOODS.find((m) => m.key === mood)?.color || "hsl(28, 10%, 40%)";

const MoodTracker = () => {
  const [todayMood, setTodayMood] = useState<string | null>(null);

  return (
    <div className="container max-w-3xl py-8 pb-24 md:pb-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Mood Tracker</h1>
        <p className="text-muted-foreground">Understand your emotional patterns</p>
      </div>

      {/* Today's Mood */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border/50 bg-card p-6 mb-6"
      >
        <h3 className="font-semibold flex items-center gap-2 mb-4">
          <Smile className="h-4 w-4 text-primary" />
          How are you feeling right now?
        </h3>
        <div className="flex gap-3 flex-wrap">
          {MOODS.map((mood) => (
            <button
              key={mood.key}
              onClick={() => setTodayMood(mood.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                todayMood === mood.key
                  ? "border-primary bg-accent text-foreground scale-105 shadow-md"
                  : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-accent/50"
              }`}
            >
              <span className="text-xl">{mood.emoji}</span>
              {mood.label}
            </button>
          ))}
        </div>
        {todayMood && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            Mood logged! Remember — acknowledging your feelings is the first step. ✨
          </motion.p>
        )}
      </motion.div>

      {/* Weekly Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-border/50 bg-card p-6 mb-6"
      >
        <h3 className="font-semibold flex items-center gap-2 mb-6">
          <TrendingUp className="h-4 w-4 text-primary" />
          This Week's Mood
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SAMPLE_DATA}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
              <YAxis hide />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  const mood = MOODS.find((m) => m.key === d.mood);
                  return (
                    <div className="rounded-lg bg-card border border-border px-3 py-2 shadow-lg text-sm">
                      <span>{mood?.emoji} {mood?.label}</span>
                    </div>
                  );
                }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {SAMPLE_DATA.map((entry, index) => (
                  <Cell key={index} fill={getColor(entry.mood)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Insight Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-border/50 bg-accent/50 p-6"
      >
        <h3 className="font-semibold flex items-center gap-2 mb-3">
          <Heart className="h-4 w-4 text-primary" />
          Weekly Insight
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You've been feeling mostly <strong className="text-foreground">happy</strong> this week! 
          Your mood tends to dip mid-week — consider taking a short walk or journaling on 
          Wednesdays to maintain balance. You're doing great. 🌟
        </p>
      </motion.div>
    </div>
  );
};

export default MoodTracker;
