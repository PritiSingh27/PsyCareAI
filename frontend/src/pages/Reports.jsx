import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

function Reports() {
  const { assessments, moodLogs, currentUser } = useContext(AppContext);

  // Filter assessments based on current user patient ID
  const patientAssessments = assessments.filter(a => a.patientId === currentUser?.id);
  const sortedAssessments = [...patientAssessments].reverse();

  const riskBadge = (level) => {
    switch (level) {
      case "High":
        return "bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20";
      case "Medium":
        return "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20";
      case "Low":
        return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20";
      default:
        return "bg-slate-50 dark:bg-slate-800 text-slate-65 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700";
    }
  };

  const moodColors = {
    happy: { bar: "bg-amber-400", label: "😊 Happy" },
    neutral: { bar: "bg-blue-400", label: "😐 Neutral" },
    sad: { bar: "bg-indigo-400", label: "😢 Sad" },
    angry: { bar: "bg-red-400", label: "😠 Angry" },
    anxious: { bar: "bg-purple-400", label: "😰 Anxious" }
  };

  const moodCounts = {};
  const moodLogsSafe = moodLogs || [];
  moodLogsSafe.forEach((log) => {
    moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
  });
  const totalMoods = moodLogsSafe.length;

  const handleDownloadSingle = (assessment) => {
    alert(
      `PDF Report for assessment on ${assessment.date} downloaded (simulated).\nScore: ${assessment.score} | Risk: ${assessment.riskLevel}`
    );
  };

  const handleDownloadAll = () => {
    alert("All reports compiled and downloaded (simulated)");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden relative">
      <Navbar />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content with 48px spacing between dashboard sections (space-y-12) */}
          <div className="lg:col-span-9 space-y-12">

            {/* Header */}
            <div className="text-left space-y-2">
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Reports &amp; Analytics
              </h1>
              <p className="text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                View your assessment history and mood reports
              </p>
            </div>

            {/* Assessment History Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm theme-transition">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                  <FileText size={20} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-lg font-black text-slate-800 dark:text-white">Previous Assessments</h2>
              </div>

              {sortedAssessments.length > 0 ? (
                <div className="space-y-4">
                  {sortedAssessments.map((assessment) => (
                    <div
                      key={assessment.id}
                      className="flex items-center justify-between p-5 bg-slate-50 dark:bg-white/[0.01] rounded-2xl border border-slate-200/60 dark:border-white/[0.06] theme-transition"
                    >
                      {/* Left Side */}
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-2 text-sm text-slate-550 dark:text-slate-400 font-bold">
                          <Calendar size={14} className="text-slate-400 dark:text-slate-500" />
                          <span>{assessment.date}</span>
                        </div>
                        <div className="text-sm text-slate-800 dark:text-slate-200 font-semibold">
                          Score: <span className="font-extrabold">{assessment.score}</span>
                        </div>
                        <span
                          className={`text-xs font-bold px-3 py-1.5 rounded-xl ${riskBadge(
                            assessment.riskLevel
                          )}`}
                        >
                          {assessment.riskLevel === "High" && (
                            <AlertTriangle size={12} className="inline mr-1 -mt-0.5" />
                          )}
                          {assessment.riskLevel === "Low" && (
                            <CheckCircle size={12} className="inline mr-1 -mt-0.5" />
                          )}
                          {assessment.riskLevel} Risk
                        </span>
                      </div>

                      {/* Right Side */}
                      <div className="flex items-center gap-3 shrink-0">
                        <Link
                          to="/risk-report"
                          className="text-indigo-65 text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:underline transition"
                        >
                          View Report
                        </Link>
                        <button
                          onClick={() => handleDownloadSingle(assessment)}
                          className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center hover:bg-indigo-500/20 transition cursor-pointer"
                          title="Download PDF"
                        >
                          <Download size={14} className="text-indigo-600 dark:text-indigo-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-14 p-8">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                    <FileText size={28} className="text-slate-300 dark:text-slate-600" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 font-bold text-sm mb-2">No assessments yet</p>
                  <p className="text-slate-400 dark:text-slate-500 text-sm mb-5 font-semibold leading-relaxed">
                    Take your first mental health assessment to see reports here.
                  </p>
                  <Link
                    to="/assessment"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-indigo-600 text-white text-sm font-bold rounded-2xl hover:bg-indigo-750 hover:shadow-lg hover:shadow-indigo-600/20 transition cursor-pointer btn-glow"
                  >
                    Start Assessment
                  </Link>
                </div>
              )}
            </div>

            {/* Mood Summary Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm theme-transition">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                    <TrendingUp size={20} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <h2 className="text-lg font-black text-slate-800 dark:text-white">Mood Trends Summary</h2>
                </div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-white/[0.02] px-3.5 py-2 rounded-xl border border-slate-200/60 dark:border-white/[0.06]">
                  {totalMoods} {totalMoods === 1 ? "entry" : "entries"} total
                </span>
              </div>

              {totalMoods > 0 ? (
                <div className="space-y-6">
                  {Object.keys(moodColors).map((mood) => {
                    const count = moodCounts[mood] || 0;
                    const percentage = totalMoods > 0 ? (count / totalMoods) * 100 : 0;

                    return (
                      <div key={mood} className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-65 text-slate-600 dark:text-slate-300 w-28 shrink-0">
                          {moodColors[mood].label}
                        </span>
                        <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${moodColors[mood].bar} transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-slate-505 text-slate-500 dark:text-slate-400 w-8 text-right">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-8 font-bold">
                  No mood data logged yet. Start tracking your mood daily!
                </p>
              )}
            </div>

            {/* Download All Reports Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={handleDownloadAll}
                className="flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black rounded-2xl transition shadow-lg shadow-indigo-600/25 cursor-pointer btn-glow"
              >
                <Download size={18} />
                Download All Reports
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
