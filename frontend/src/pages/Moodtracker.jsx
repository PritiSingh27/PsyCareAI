import React, { useState, useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  Smile,
  Frown,
  Meh,
  Angry,
  AlertTriangle,
  HeartPulse,
  Calendar,
  CheckCircle2,
  Edit3,
  TrendingUp,
  Lock
} from "lucide-react";

const moodOptions = [
  { key: "happy", label: "Happy / Calm", emoji: "😊", Icon: Smile, color: "emerald", barColor: "bg-emerald-500" },
  { key: "neutral", label: "Neutral / Okay", emoji: "😐", Icon: Meh, color: "blue", barColor: "bg-blue-500" },
  { key: "anxious", label: "Anxious / Uneasy", emoji: "😰", Icon: AlertTriangle, color: "purple", barColor: "bg-purple-500" },
  { key: "sad", label: "Sad / Low", emoji: "😔", Icon: Frown, color: "indigo", barColor: "bg-indigo-500" },
  { key: "angry", label: "Stressed / Frustrated", emoji: "😠", Icon: Angry, color: "rose", barColor: "bg-rose-500" },
];

const todayISO = () => new Date().toISOString().split("T")[0];

const Moodtracker = () => {
  const { moodLogs, addMoodLog, currentUser } = useContext(AppContext);

  // Patient isolated mood entries
  const patientLogs = useMemo(() => {
    if (!currentUser) return [];
    return (moodLogs || []).filter(
      (log) => log.patientId === currentUser.id || !log.patientId
    );
  }, [moodLogs, currentUser]);

  const todayStr = todayISO();
  const existingTodayLog = useMemo(() => {
    return patientLogs.find((log) => log.date === todayStr);
  }, [patientLogs, todayStr]);

  const [selectedMood, setSelectedMood] = useState(existingTodayLog?.mood || "happy");
  const [intensity, setIntensity] = useState(existingTodayLog?.intensity || 3);
  const [notes, setNotes] = useState(existingTodayLog?.notes || "");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Synchronize state if existing log loads
  React.useEffect(() => {
    if (existingTodayLog) {
      setSelectedMood(existingTodayLog.mood);
      setIntensity(existingTodayLog.intensity || 3);
      setNotes(existingTodayLog.notes || "");
    }
  }, [existingTodayLog]);

  const handleSaveMood = (e) => {
    e.preventDefault();
    addMoodLog(selectedMood, intensity, notes, todayStr);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // Sort logs for history (most recent first)
  const sortedHistory = useMemo(() => {
    return [...patientLogs].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [patientLogs]);

  // Weekly trend data (last 7 recorded days)
  const weeklyLogs = useMemo(() => {
    return [...patientLogs]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(-7);
  }, [patientLogs]);

  const getMoodMeta = (key) => moodOptions.find((m) => m.key === key) || moodOptions[1];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-8 text-left">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
                  <HeartPulse className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  <span>Daily Mood Log</span>
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Track your daily mood and intensity to observe wellness patterns over time.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700/60 text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                <Lock className="w-3.5 h-3.5 text-indigo-500" />
                <span>Private & Encrypted</span>
              </div>
            </div>

            {/* Log / Edit Today's Entry Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Today's Entry ({todayStr})</span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                    {existingTodayLog ? "You have already logged your mood today. You can update your entry below." : "Record your current mood state for today."}
                  </p>
                </div>
                {existingTodayLog && (
                  <span className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-3 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800">
                    <Edit3 size={13} />
                    <span>Editing Today's Log</span>
                  </span>
                )}
              </div>

              {savedSuccess && (
                <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Mood entry saved successfully for today.</span>
                </div>
              )}

              <form onSubmit={handleSaveMood} className="space-y-6">
                
                {/* 1. Mood Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Select Your Mood
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {moodOptions.map((m) => {
                      const isSelected = selectedMood === m.key;
                      return (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => setSelectedMood(m.key)}
                          className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all cursor-pointer ${
                            isSelected
                              ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-600 dark:border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold shadow-xs"
                              : "bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300"
                          }`}
                        >
                          <span className="text-2xl mb-1.5">{m.emoji}</span>
                          <span className="text-xs font-semibold">{m.label.split(" / ")[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Intensity Rating (1-5) */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Mood Intensity Rating (1 to 5)
                    </label>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800">
                      Level {intensity} / 5
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setIntensity(lvl)}
                        className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          intensity === lvl
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 px-1">
                    <span>1 = Mild / Low</span>
                    <span>3 = Moderate</span>
                    <span>5 = Strong / Intense</span>
                  </div>
                </div>

                {/* 3. Optional Private Note */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Private Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write a brief note about what influenced your mood today..."
                    className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 font-medium leading-relaxed"
                  />
                </div>

                {/* Save Button */}
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  <span>{existingTodayLog ? "Update Today's Mood Log" : "Save Today's Mood Log"}</span>
                </button>

              </form>
            </div>

            {/* Weekly Trend Bar Graph */}
            {weeklyLogs.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Weekly Intensity Trend</span>
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">Last 7 logged entries</span>
                </div>

                <div className="grid grid-cols-7 gap-2 pt-4 pb-2 items-end h-36">
                  {weeklyLogs.map((log, idx) => {
                    const meta = getMoodMeta(log.mood);
                    const pct = Math.round(((log.intensity || 3) / 5) * 100);
                    return (
                      <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                          {log.intensity || 3}
                        </span>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-lg h-24 flex items-end p-1">
                          <div
                            className={`w-full rounded-md ${meta.barColor} transition-all duration-300`}
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 truncate max-w-[40px]">
                          {log.date.slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* History Table Log */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Mood Log History ({sortedHistory.length})
              </h3>

              {sortedHistory.length === 0 ? (
                <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-xs font-medium">
                  No mood logs recorded yet. Use the form above to record today's mood.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                        <th className="py-3 px-3">Date</th>
                        <th className="py-3 px-3">Mood</th>
                        <th className="py-3 px-3">Intensity</th>
                        <th className="py-3 px-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {sortedHistory.map((log) => {
                        const meta = getMoodMeta(log.mood);
                        return (
                          <tr key={log.id || log.date} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-3 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                              {log.date}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 font-medium">
                                <span className="text-base">{meta.emoji}</span>
                                <span className="capitalize text-slate-800 dark:text-slate-200">{meta.label.split(" / ")[0]}</span>
                              </span>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap font-bold text-indigo-600 dark:text-indigo-400">
                              {log.intensity || 3} / 5
                            </td>
                            <td className="py-3 px-3 text-slate-600 dark:text-slate-400 font-medium">
                              {log.notes || <span className="italic text-slate-400">No notes written</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Moodtracker;