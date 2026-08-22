import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  Smile,
  Frown,
  Meh,
  Angry,
  AlertTriangle,
  Plus,
  Calendar,
  TrendingUp,
  Info
} from "lucide-react";

const pageVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const moodOptions = [
  {
    key: "happy",
    label: "Happy",
    emoji: "😊",
    Icon: Smile,
    color: "amber",
    value: 5,
    bg: "bg-amber-500/10",
    bgActive: "bg-amber-500/20",
    border: "border-amber-400/40",
    text: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-400",
    ring: "ring-amber-400/30",
  },
  {
    key: "neutral",
    label: "Neutral",
    emoji: "😐",
    Icon: Meh,
    color: "blue",
    value: 3,
    bg: "bg-blue-500/10",
    bgActive: "bg-blue-500/20",
    border: "border-blue-400/40",
    text: "text-blue-600 dark:text-blue-400",
    bar: "bg-blue-400",
    ring: "ring-blue-400/30",
  },
  {
    key: "sad",
    label: "Sad",
    emoji: "😔",
    Icon: Frown,
    color: "indigo",
    value: 1,
    bg: "bg-indigo-500/10",
    bgActive: "bg-indigo-500/20",
    border: "border-indigo-400/40",
    text: "text-indigo-600 dark:text-indigo-400",
    bar: "bg-indigo-400",
    ring: "ring-indigo-400/30",
  },
  {
    key: "angry",
    label: "Angry",
    emoji: "😠",
    Icon: Angry,
    color: "red",
    value: 2,
    bg: "bg-red-500/10",
    bgActive: "bg-red-500/20",
    border: "border-red-400/40",
    text: "text-red-600 dark:text-red-400",
    bar: "bg-red-400",
    ring: "ring-red-400/30",
  },
  {
    key: "anxious",
    label: "Anxious",
    emoji: "😰",
    Icon: AlertTriangle,
    color: "purple",
    value: 2,
    bg: "bg-purple-500/10",
    bgActive: "bg-purple-500/20",
    border: "border-purple-400/40",
    text: "text-purple-600 dark:text-purple-400",
    bar: "bg-purple-400",
    ring: "ring-purple-400/30",
  },
];

const getMoodOption = (key) =>
  moodOptions.find((m) => m.key === key) || moodOptions[1];

const todayISO = () => new Date().toISOString().split("T")[0];

const Moodtracker = () => {
  const { moodLogs, addMoodLog } = useContext(AppContext);

  const [selectedMood, setSelectedMood] = useState(null);
  const [notes, setNotes] = useState("");
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLogMood = () => {
    if (!selectedMood) return;
    addMoodLog(selectedMood, notes, selectedDate);
    setShowSuccess(true);
    setSelectedMood(null);
    setNotes("");
    setSelectedDate(todayISO());
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Weekly chart data (last 7 logs)
  const recentLogs = [...(moodLogs || [])].reverse().slice(0, 7).reverse();

  const maxMoodValue = 5;

  const barHeightPercent = (val) => Math.round((val / maxMoodValue) * 100);

  const formatDay = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", { weekday: "short" });
    } catch {
      return dateStr;
    }
  };

  // Mood history (reverse chronological)
  const sortedLogs = [...(moodLogs || [])].reverse();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-9 space-y-8"
            initial="hidden"
            animate="visible"
            variants={pageVariants}
          >
            
            {/* Header */}
            <div className="text-left space-y-1">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Mood Log Tracker
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Log emotional states daily to generate trend graphs for self-evaluation.
              </p>
            </div>

            {/* Log Today's Mood */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left theme-transition">
              <h2 className="text-base font-bold text-slate-850 dark:text-white mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-500" />
                Log Your Mood
              </h2>

              {/* Mood Buttons */}
              <div className="flex flex-wrap gap-4 mb-6">
                {moodOptions.map((mood) => {
                  const isActive = selectedMood === mood.key;
                  return (
                    <button
                      key={mood.key}
                      onClick={() => setSelectedMood(mood.key)}
                      className={`flex flex-col items-center justify-center px-6 py-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer group hover:-translate-y-1
                        ${
                          isActive
                            ? `${mood.bgActive} border-indigo-500 dark:border-indigo-400 ${mood.text} ring-2 ${mood.ring} shadow-md scale-105`
                            : `bg-slate-50 dark:bg-white/[0.02] border-transparent text-slate-500 dark:text-slate-400 hover:border-slate-200 dark:hover:border-white/[0.1] hover:shadow-sm`
                        }`}
                    >
                      <mood.Icon
                        className={`w-7 h-7 mb-2 transition-transform group-hover:scale-110 ${
                          isActive ? mood.text : "text-slate-400 dark:text-slate-500"
                        }`}
                      />
                      <span
                        className={`text-xs font-bold ${
                          isActive ? "text-slate-800 dark:text-white" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {mood.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Notes */}
              <textarea
                className="w-full bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] rounded-2xl p-4 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-455 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-300 dark:focus:border-indigo-600/30 transition resize-none min-h-[110px] mb-6 font-semibold"
                placeholder="Add a note about how you're feeling today…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />

              {/* Date Picker */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  Select Date
                </label>
                <input
                  type="date"
                  className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] rounded-2xl px-4 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400/40 transition font-bold"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              {/* Log Button */}
              <button
                onClick={handleLogMood}
                disabled={!selectedMood}
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-white shadow transition-all duration-300 hover:scale-[1.01] active:scale-[0.98]
                  ${
                    selectedMood
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-600/20 cursor-pointer btn-glow"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed"
                  }`}
              >
                <Plus className="w-5 h-5" />
                <span>Log Mood Entry</span>
              </button>

              {/* Success Message */}
              {showSuccess && (
                <div className="mt-4 px-5 py-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium animate-fadeIn">
                  Mood entry logged successfully!
                </div>
              )}
            </div>

            {/* Weekly Mood Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left theme-transition">
              <h2 className="text-base font-bold text-slate-850 dark:text-white mb-8 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                Weekly Mood Trends
              </h2>

              {recentLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-slate-400 dark:text-slate-500 text-sm font-bold gap-3">
                  <Info size={24} />
                  <span>No mood data logged yet. Complete your first log!</span>
                </div>
              ) : (
                <div className="flex items-end gap-5 h-44 px-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                  {recentLogs.map((log, idx) => {
                    const mood = getMoodOption(log.mood);
                    const heightPct = barHeightPercent(mood.value);
                    return (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center justify-end h-full group"
                      >
                        <div className="text-base mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {mood.emoji}
                        </div>
                        <div
                          className={`w-full max-w-[32px] rounded-t-xl ${mood.bar} transition-all duration-500 hover:brightness-105`}
                          style={{ height: `${heightPct}%`, minHeight: 16 }}
                          title={`${mood.label} (${mood.value}/5)`}
                        />
                        <span className="mt-3 text-xs font-bold text-slate-400 dark:text-slate-500">
                          {formatDay(log.date)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mood History Log */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left theme-transition">
              <h2 className="text-base font-bold text-slate-850 dark:text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-500" />
                Mood History Ledger
              </h2>

              {sortedLogs.length === 0 ? (
                <div className="text-slate-455 text-slate-400 dark:text-slate-500 text-sm text-center py-10 font-bold flex flex-col items-center gap-3">
                  <Info size={24} />
                  <span>No historical mood records found.</span>
                </div>
              ) : (
                <div className="space-y-4">
                  {sortedLogs.map((log, idx) => {
                    const mood = getMoodOption(log.mood);
                    return (
                      <div
                        key={idx}
                        className={`flex flex-row items-center gap-4 px-5 py-4.5 rounded-2xl bg-slate-50 dark:bg-white/[0.01] border border-slate-200/50 dark:border-white/[0.05] transition hover:shadow-sm`}
                      >
                        {/* Emoji Circle */}
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-lg">
                          {mood.emoji}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <span className={`font-bold text-sm ${mood.text}`}>
                              {mood.label}
                            </span>
                            <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
                              {log.date}
                            </span>
                          </div>
                          {log.notes && (
                            <p className="text-slate-500 dark:text-slate-400 text-sm truncate font-medium">
                              {log.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Moodtracker;