import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { 
  FileDown, 
  Calendar, 
  ShieldAlert, 
  CheckCircle,
  Lightbulb,
  PhoneCall,
  Info,
  ChevronRight,
  TrendingUp,
  RotateCcw,
  ArrowRight
} from "lucide-react";

function RiskReport() {
  const { assessments } = useContext(AppContext);

  // Load the latest completed assessment
  const latestAssessment = assessments && assessments.length > 0 ? assessments[assessments.length - 1] : null;

  if (!latestAssessment) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <Sidebar />
            </div>
            <div className="lg:col-span-9 bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-xs text-center py-20 space-y-5">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <Info size={22} />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Evaluation Results Found</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Complete the 12-question adaptive evaluation under the Assessment tab to view your screening report.
                </p>
              </div>
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Start Assessment</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const {
    score,
    percentageScore = 0,
    riskLevel = "Moderate",
    statusBadgeColor = "text-indigo-700 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800",
    hasCrisisFlag = false,
    categoryScores = {},
    summaryText = "Your evaluation indicates current wellbeing markers.",
    recommendations = [],
    date = new Date().toISOString().split("T")[0],
  } = latestAssessment;

  const handleDownload = () => {
    alert(`PsyCare AI Summary Report\nDate: ${date}\nScore: ${percentageScore}%\nLevel: ${riskLevel}\nSummary downloaded successfully.`);
  };

  const categoryList = Object.values(categoryScores);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Title & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Wellbeing Evaluation Summary
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Evaluation completed on {date}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  <FileDown size={15} />
                  <span>Download Summary</span>
                </button>
                <Link
                  to="/assessment"
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 rounded-lg transition-colors"
                >
                  <RotateCcw size={14} />
                  <span>New Evaluation</span>
                </Link>
              </div>
            </div>

            {/* Crisis Alert Banner (Shown if crisis flag triggered) */}
            {hasCrisisFlag && (
              <div className="p-5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-100 space-y-3">
                <div className="flex items-center gap-2.5 font-bold text-base">
                  <ShieldAlert size={20} className="text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>Immediate Professional Support Recommended</span>
                </div>
                <p className="text-xs sm:text-sm text-rose-800 dark:text-rose-200 leading-relaxed">
                  Your screening responses indicate significant emotional distress or self-harm indicators. Please connect immediately with a student helpline, professional doctor, or crisis support counsellor.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="tel:14416"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg transition-colors"
                  >
                    <PhoneCall size={14} />
                    <span>Call Tele-MANAS (14416 / 1800-891-4416)</span>
                  </a>
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-rose-300 dark:border-rose-700 font-semibold text-xs rounded-lg hover:bg-rose-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Calendar size={14} />
                    <span>Book Urgent Doctor Appointment</span>
                  </Link>
                </div>
              </div>
            )}

            {/* Severity Band & Core Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Overall Severity Badge Card */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Overall Severity Band
                  </span>
                  <div className="flex items-center gap-2 pt-1">
                    <span className={`px-3 py-1 text-xs font-bold rounded-md border ${statusBadgeColor}`}>
                      {riskLevel}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    {percentageScore}%
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Weighted evaluation percentage
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                  <span>Standardized PHQ-9 & GAD-7 screening weights</span>
                </div>
              </div>

              {/* Summary Description Card */}
              <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider">
                    <TrendingUp size={15} />
                    <span>Screening Observations</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                    {summaryText}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to="/book-appointment"
                    className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs transition-colors shadow-xs"
                  >
                    <Calendar size={14} />
                    <span>Consult a Doctor</span>
                  </Link>
                  <Link
                    to="/chat"
                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg font-semibold text-xs transition-colors"
                  >
                    <span>Talk to AI Assistant</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

            </div>

            {/* Domain-wise Breakdown Section */}
            {categoryList.length > 0 && (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Functional Domain Insights
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Breakdown of evaluated mental wellbeing categories from your screening
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {categoryList.map((cat) => (
                    <div key={cat.categoryKey} className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200/70 dark:border-slate-800 space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-800 dark:text-slate-200">{cat.label}</span>
                        <span className={cat.percentage > 50 ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-400"}>
                          {cat.percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            cat.percentage > 65
                              ? "bg-amber-500"
                              : cat.percentage > 35
                              ? "bg-indigo-500"
                              : "bg-emerald-500"
                          }`}
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Next Steps */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb size={18} className="text-amber-500" />
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Personalized Self-Care Action Steps
                </h2>
              </div>

              <div className="space-y-2.5">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-800 text-xs">
                    <CheckCircle size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                      {rec}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-4 bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 rounded-xl text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2.5">
              <Info size={15} className="shrink-0 mt-0.5 text-slate-400" />
              <p>
                <strong>Important Notice:</strong> PsyCare AI screening evaluations provide preliminary wellness indicators to support personal awareness. They do not constitute formal medical diagnoses or psychiatric certifications. If you are experiencing severe distress, please consult a qualified clinician.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default RiskReport;
