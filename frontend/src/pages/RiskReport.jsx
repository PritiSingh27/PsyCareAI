import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { 
  FileDown, 
  UserPlus, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle,
  Lightbulb,
  Phone,
  Info,
  ChevronRight,
  TrendingUp,
  Activity
} from "lucide-react";

const pageVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

function RiskReport() {
  const { assessments } = useContext(AppContext);
  const reportRef = useRef();

  // Load the latest completed assessment
  const latestAssessment = assessments && assessments.length > 0 ? assessments[assessments.length - 1] : null;

  if (!latestAssessment) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <Sidebar />
            </div>
            <div className="lg:col-span-9 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-center py-24 theme-transition flex flex-col items-center justify-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                <Info size={28} />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">No Assessment Report Found</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">Please complete the Clinical Questionnaire under the Assessment tab first to view diagnostics results.</p>
              </div>
              <Link to="/assessment" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold shadow-md cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] btn-glow">Start Assessment</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { score, riskLevel, probabilities, date } = latestAssessment;

  // Recommendations builder
  const getRecommendations = () => {
    const recs = [];
    if (probabilities.stress > 50) {
      recs.push({
        title: "Mindfulness & Box Breathing",
        desc: "Practice 4-4-4-4 deep breathing logs twice daily to reduce cortisol levels and regulate autonomic nervous responses."
      });
    }
    if (probabilities.anxiety > 50) {
      recs.push({
        title: "Cognitive Restructuring Sheets",
        desc: "Log daily anxious thoughts and counter them with evidence-based logic logs under our journal features."
      });
    }
    if (probabilities.depression > 50) {
      recs.push({
        title: "Behavioral Activation Cycles",
        desc: "Schedule 3 low-exertion outdoor physical activities (like walking or gardening) per week to boost endorphin baselines."
      });
    }
    if (probabilities.panic > 40) {
      recs.push({
        title: "5-4-3-2-1 Sensory Grounding",
        desc: "Commit to localizing sensory triggers during intense anxiety spikes to anchor thoughts back to physical coordinates."
      });
    }
    if (recs.length === 0) {
      recs.push({
        title: "Daily Gratitude Logs",
        desc: "Document 3 positive interactions every evening to strengthen mental resilience and maintain stable mood cycles."
      });
    }
    return recs;
  };

  const handleDownload = () => {
    alert(`PsyCare AI Report Generated on ${date}\nScore: ${score}/30\nRisk Level: ${riskLevel}\nDownloading report... (Simulated PDF download successful)`);
  };

  // Helper to draw circle progress rings
  const renderCircleProgress = (percent, colorClass, size = 80, strokeWidth = 8) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percent / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className={`transition-all duration-1000 ${colorClass}`}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-sm font-black text-slate-800 dark:text-white">{percent}%</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Risk Report */}
          <motion.div 
            className="lg:col-span-9 space-y-8"
            initial="hidden"
            animate="visible"
            variants={pageVariants}
          >
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 text-left">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  AI Diagnostics Report
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mt-1">
                  Report generated on {date} &bull; ID: {latestAssessment.id}
                </p>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={handleDownload}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-white/[0.06] text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-xs hover:bg-slate-50 dark:hover:bg-white/[0.05] transition shadow-sm cursor-pointer"
                >
                  <FileDown size={14} />
                  <span>Download PDF</span>
                </button>

                <Link
                  to="/appointments"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs shadow-lg shadow-indigo-600/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer btn-glow"
                >
                  <UserPlus size={14} />
                  <span>Consult Specialist</span>
                </Link>
              </div>
            </div>

            {/* Emergency SOS Banner (Visible only on High Risk) */}
            {riskLevel === "High" && (
              <motion.div 
                variants={cardVariants}
                className="bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-900 dark:text-red-300 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md"
              >
                <div className="flex items-start gap-4 text-left">
                  <div className="p-3.5 bg-red-65 bg-red-600 text-white rounded-2xl shrink-0 mt-0.5 animate-bounce">
                    <ShieldAlert size={20} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-base text-red-800 dark:text-red-400">Critical Priority Safety Intervention</h3>
                    <p className="text-xs sm:text-sm text-red-700 dark:text-red-400/80 font-medium leading-relaxed max-w-2xl">
                      Your assessment registers highly severe emotional indexes. Please connect with official medical support, a helpline, or a counselor immediately. Tele-MANAS support is available 24/7.
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto shrink-0">
                  <a
                    href="tel:14416"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-lg transition-all cursor-pointer hover:scale-[1.02]"
                  >
                    <Phone size={14} />
                    <span>Dial 14416 (India)</span>
                  </a>
                </div>
              </motion.div>
            )}

            {/* Assessment Score Details */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left Column: Severity Score */}
              <div className="md:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between items-center text-center theme-transition">
                <div className="space-y-1.5 w-full">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    Diagnostics Score
                  </span>
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base">Overall Severity</h3>
                </div>

                {/* Circular Score */}
                <div className="relative my-8 flex items-center justify-center">
                  <svg className="transform -rotate-90" width="130" height="130">
                    <circle cx="65" cy="65" r="55" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="12" fill="transparent" />
                    <circle
                      cx="65"
                      cy="65"
                      r="55"
                      className={`transition-all duration-1000 ${
                        riskLevel === "High" ? "stroke-red-600 dark:stroke-red-500" :
                        riskLevel === "Medium" ? "stroke-amber-500" : "stroke-emerald-500"
                      }`}
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 55}
                      strokeDashoffset={(2 * Math.PI * 55) - (score / 30) * (2 * Math.PI * 55)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-black text-slate-800 dark:text-white">{score}</span>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-wider mt-0.5">Max 30</span>
                  </div>
                </div>

                <div className="space-y-2.5 w-full">
                  <div className={`px-4 py-2 rounded-2xl text-xs font-black inline-block capitalize ${
                    riskLevel === "High" ? "bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20" :
                    riskLevel === "Medium" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20" :
                    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                  }`}>
                    {riskLevel} Risk
                  </div>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold leading-relaxed px-1">
                    Evaluation logs above 15 points recommend consultation scheduling.
                  </p>
                </div>
              </div>

              {/* Right Column: Conditions Probability Grid */}
              <div className="md:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                <div className="flex items-center gap-2">
                  <Activity className="text-indigo-600 dark:text-indigo-400" size={18} />
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm uppercase tracking-wider">AI Symptom Probability</h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  
                  {/* Anxiety */}
                  <div className="space-y-3.5 p-4 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex flex-col items-center">
                    {renderCircleProgress(probabilities.anxiety, "stroke-indigo-600 dark:stroke-indigo-400")}
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">Anxiety</h4>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-0.5">GAD-7</p>
                    </div>
                  </div>

                  {/* Depression */}
                  <div className="space-y-3.5 p-4 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex flex-col items-center">
                    {renderCircleProgress(probabilities.depression, "stroke-purple-600 dark:stroke-purple-400")}
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">Depression</h4>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-0.5">PHQ-9</p>
                    </div>
                  </div>

                  {/* Stress */}
                  <div className="space-y-3.5 p-4 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex flex-col items-center">
                    {renderCircleProgress(probabilities.stress, "stroke-blue-600 dark:stroke-blue-400")}
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">Stress</h4>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Overload</p>
                    </div>
                  </div>

                  {/* Panic */}
                  <div className="space-y-3.5 p-4 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex flex-col items-center">
                    {renderCircleProgress(probabilities.panic, "stroke-pink-500 dark:stroke-pink-400")}
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">Panic</h4>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Spikes</p>
                    </div>
                  </div>

                </div>

                <div className="p-4 bg-indigo-500/10 border border-indigo-200/20 dark:border-indigo-800/30 rounded-2xl text-xs text-indigo-705 text-indigo-700 dark:text-indigo-400 leading-relaxed font-semibold">
                  Probability margins represent likelihood scores mapped from questionnaire patterns. These scores support baseline tracking and clinical consultation triages.
                </div>
              </div>

            </div>

            {/* Recommendations Section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
              <div className="flex items-center gap-2">
                <Lightbulb className="text-amber-500" size={20} />
                <h3 className="font-extrabold text-slate-800 dark:text-white text-sm uppercase tracking-wider">AI Suggested Action Plan</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {getRecommendations().map((rec, idx) => (
                  <div key={idx} className="p-5 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex items-start gap-4 transition hover:shadow-sm">
                    <div className="p-2.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
                      <CheckCircle size={16} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-slate-800 dark:text-slate-200 text-sm">{rec.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">{rec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default RiskReport;
