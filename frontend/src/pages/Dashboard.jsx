import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { 
  Smile, 
  Calendar, 
  ClipboardCheck, 
  Sparkles,
  Bot,
  UserCheck,
  TrendingUp,
  HeartPulse,
  Clock,
  ChevronRight,
  AlertCircle
} from "lucide-react";

/* ── Animation variants ── */
const containerVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.5, 
      staggerChildren: 0.1 
    } 
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: "easeOut" } 
  }
};


function Dashboard() {
  const { currentUser, moodLogs, assessments, appointments } = useContext(AppContext);
  const navigate = useNavigate();

  // Enforce first-time assessment: Patient must have at least one assessment
  useEffect(() => {
    if (currentUser && currentUser.role === "patient") {
      const patientAssessments = assessments.filter(a => a.patientId === currentUser.id);
      if (patientAssessments.length === 0) {
        navigate("/assessment", { replace: true });
      }
    }
  }, [currentUser, assessments, navigate]);

  // Time-based greeting helper
  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return "Good Morning";
    if (hrs < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Extract metrics dynamically
  const latestAssessment = assessments && assessments.length > 0 ? assessments[assessments.length - 1] : null;
  const moodScore = latestAssessment ? latestAssessment.probabilities.stress : 0;
  
  // Calculate dynamic mood average
  const moodMap = { happy: 5, neutral: 3, sad: 1, angry: 2, anxious: 2 };
  const moodLogsSafe = moodLogs || [];
  const moodValues = moodLogsSafe.map(l => moodMap[l.mood] || 3);
  const avgMood = moodValues.length > 0 ? (moodValues.reduce((a, b) => a + b, 0) / moodValues.length).toFixed(1) : "3.0";
  
  const getMoodLabel = (val) => {
    if (val >= 4.0) return "Excellent";
    if (val >= 2.5) return "Stable";
    return "Declining";
  };

  // Appointment counts
  const appointmentsSafe = appointments || [];
  const pendingApts = appointmentsSafe.filter(a => a.status === "pending").length;
  const acceptedApts = appointmentsSafe.filter(a => a.status === "accepted").length;
  const confirmedAptsList = appointmentsSafe.filter(a => a.status === "accepted");

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden relative">
      {/* Background blobs for premium SaaS style */}
      <div className="absolute top-24 left-10 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-24 right-10 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <Navbar />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content with 48px spacing between dashboard sections (space-y-12) */}
          <motion.div 
            className="lg:col-span-9 space-y-12"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            
            {/* Greeting Header */}
            <motion.div 
              variants={cardVariants}
              className="glass-card rounded-[24px] p-8 border border-white dark:border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/10 dark:to-purple-950/10 theme-transition"
            >
              <div className="space-y-2 z-10 text-left">
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  {getGreeting()}, {currentUser?.name || "User"} 👋
                </h1>
                <p className="text-[16px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                  Welcome back to your dashboard. Let's look at your dynamic metrics and health triages today.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2 bg-indigo-500/10 dark:bg-indigo-400/10 border border-indigo-200/30 dark:border-indigo-500/15 text-indigo-600 dark:text-indigo-400 px-4.5 py-2.5 rounded-2xl text-[14px] font-bold z-10 uppercase tracking-wider">
                <Sparkles size={14} className="animate-pulse" />
                <span>AI Diagnostics Sync</span>
              </div>
            </motion.div>

            {/* Statistics Row (Gap 32px) */}
            <motion.div 
              variants={cardVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              
              {/* Mood Average */}
              <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between hover-lift theme-transition">
                <div className="flex justify-between items-start">
                  <span className="text-[14px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Mood Status</span>
                  <Smile className="text-amber-500" size={18} />
                </div>
                <div className="mt-6 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white leading-tight">
                    {getMoodLabel(parseFloat(avgMood))}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-bold">Avg: {avgMood} / 5.0</p>
                </div>
              </div>

              {/* Consultations */}
              <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between hover-lift theme-transition">
                <div className="flex justify-between items-start">
                  <span className="text-[14px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Appointments</span>
                  <Calendar className="text-purple-500 dark:text-purple-400" size={18} />
                </div>
                <div className="mt-6 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white leading-tight">
                    {acceptedApts + pendingApts} Sessions
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-bold">
                    {pendingApts} pending approval
                  </p>
                </div>
              </div>

              {/* Evaluations */}
              <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between hover-lift theme-transition">
                <div className="flex justify-between items-start">
                  <span className="text-[14px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Assessments</span>
                  <ClipboardCheck className="text-indigo-500 dark:text-indigo-400" size={18} />
                </div>
                <div className="mt-6 text-left">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white leading-tight">
                    {assessments?.length || 0} Logs
                  </h3>
                  <p className="text-xs text-slate-505 text-slate-500 mt-1 font-bold truncate">
                    {latestAssessment ? latestAssessment.date : "No records yet"}
                  </p>
                </div>
              </div>

              {/* AI Severity */}
              <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between hover-lift theme-transition">
                <div className="flex justify-between items-start">
                  <span className="text-[14px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">AI Triage</span>
                  <HeartPulse className="text-pink-500 dark:text-pink-400" size={18} />
                </div>
                <div className="mt-6 text-left">
                  <h3 className={`text-xl sm:text-2xl font-black leading-tight ${
                    latestAssessment?.riskLevel === "High" ? "text-red-500 dark:text-red-400 animate-pulse" :
                    latestAssessment?.riskLevel === "Medium" ? "text-amber-500 dark:text-amber-400" : "text-emerald-500 dark:text-emerald-400"
                  }`}>
                    {latestAssessment ? latestAssessment.riskLevel : "No Logs"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-bold">
                    Severity margin
                  </p>
                </div>
              </div>

            </motion.div>

            {/* Quick Actions Panel */}
            <motion.div variants={cardVariants} className="space-y-5">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight text-left">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                
                {/* Action 1 */}
                <Link
                  to="/assessment"
                  className="glass-card premium-card rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left flex flex-col justify-between min-h-[160px] group theme-transition"
                >
                  <div className="p-3 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl w-fit">
                    <ClipboardCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Start Assessment</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Evaluate wellness index</p>
                  </div>
                </Link>

                {/* Action 2 */}
                <Link
                  to="/appointments"
                  className="glass-card premium-card rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left flex flex-col justify-between min-h-[160px] group theme-transition"
                >
                  <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl w-fit">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">Book Consult</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Schedule medical consultation</p>
                  </div>
                </Link>

                {/* Action 3 */}
                <Link
                  to="/chat"
                  className="glass-card premium-card rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left flex flex-col justify-between min-h-[160px] group theme-transition"
                >
                  <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl w-fit">
                    <Bot size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Open AI Chat</h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">24/7 comforting dialogue</p>
                  </div>
                </Link>

              </div>
            </motion.div>

            {/* Bottom Grid: Recent Activity & Conditions Probability */}
            <motion.div 
              variants={cardVariants}
              className="grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              
              {/* Activity Timeline */}
              <div className="md:col-span-7 bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-bold text-slate-850 dark:text-white text-sm uppercase tracking-wider">Clinical Activity Timeline</h3>
                  <TrendingUp size={16} className="text-slate-400 dark:text-slate-500" />
                </div>

                <div className="relative border-l-2 border-slate-100 dark:border-slate-800 pl-6 ml-3 space-y-8">
                  {moodLogsSafe.slice(-2).reverse().map((log, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-amber-500 border-4 border-white dark:border-slate-900" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          Logged mood as <span className="capitalize text-amber-600 dark:text-amber-400">{log.mood}</span>
                        </p>
                        {log.notes && <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">{log.notes}</p>}
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                          <Clock size={10} />
                          <span>{log.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {assessments.slice(-1).map((as, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-slate-900" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          Finished AI Diagnostics Evaluation
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                          Assigned risk category: <span className="text-indigo-600 dark:text-indigo-400 font-black">{as.riskLevel} Risk</span> (Score: {as.score}/30)
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                          <Clock size={10} />
                          <span>{as.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stress / Anxiety Breakdown Dial */}
              <div className="md:col-span-5 bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between text-left theme-transition">
                <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-bold text-slate-850 dark:text-white text-sm uppercase tracking-wider">AI Disorder Probability</h3>
                </div>

                {latestAssessment ? (
                  <div className="space-y-5 pt-4">
                    {[
                      { label: "Anxiety", pct: latestAssessment.probabilities.anxiety, color: "bg-indigo-500" },
                      { label: "Depression", pct: latestAssessment.probabilities.depression, color: "bg-purple-500" },
                      { label: "Stress", pct: latestAssessment.probabilities.stress, color: "bg-blue-500" }
                    ].map(({ label, pct, color }) => (
                      <div key={label} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-350">
                          <span>{label}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <motion.div 
                            className={`${color} h-2 rounded-full`}
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 space-y-4">
                    <AlertCircle size={28} className="mx-auto text-slate-300 dark:text-slate-600" />
                    <p className="text-sm text-slate-400 dark:text-slate-500 font-bold">No diagnostic report available.</p>
                  </div>
                )}
              </div>

            </motion.div>

            {/* Upcoming Appointments Summary Widget */}
            {confirmedAptsList.length > 0 && (
              <motion.div 
                variants={cardVariants}
                className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-left theme-transition"
              >
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                  <h3 className="font-bold text-slate-850 dark:text-white text-sm uppercase tracking-wider">Confirmed Consultations</h3>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/30">Active</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {confirmedAptsList.map((apt) => (
                    <div key={apt.id} className="p-5 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600">
                          <Calendar size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{apt.doctorName}</p>
                          <p className="text-xs text-slate-505 text-slate-500 dark:text-slate-400 font-semibold">{apt.date} at {apt.time}</p>
                        </div>
                      </div>
                      <Link to="/appointments" className="p-2 bg-white dark:bg-slate-900 text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 rounded-xl border border-slate-200/60 dark:border-slate-805 shadow-sm transition">
                        <ChevronRight size={16} />
                      </Link>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* AI Action Plan recommendation widget */}
            {latestAssessment && (
              <motion.div 
                variants={cardVariants}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-200/30 dark:border-white/[0.06] rounded-[24px] p-8 text-left relative overflow-hidden"
              >
                <div className="space-y-4 z-10 relative">
                  <div className="flex items-center gap-2">
                    <Sparkles className="text-indigo-600 dark:text-indigo-400" size={18} />
                    <h3 className="font-bold text-sm text-slate-850 dark:text-white uppercase tracking-wider">AI Suggested Action Plan</h3>
                  </div>
                  <p className="text-[16px] text-slate-600 dark:text-slate-350 leading-relaxed font-semibold max-w-2xl">
                    Based on your clinical stress level ({moodScore}%), we highly suggest practicing daily Box Breathing exercises and logging your emotional baseline regularly.
                  </p>
                  <div className="flex gap-3 pt-2">
                    <Link to="/assessment" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/15">View Details</Link>
                    <Link to="/chat" className="px-5 py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700">Chat with AI</Link>
                  </div>
                </div>
              </motion.div>
            )}

          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;