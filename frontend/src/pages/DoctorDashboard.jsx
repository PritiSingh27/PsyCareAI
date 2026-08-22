import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { 
  Users, 
  Calendar, 
  Check, 
  X, 
  FileText, 
  Heart, 
  TrendingUp, 
  BrainCircuit, 
  Stethoscope,
  Smile,
  Activity,
  User,
  Info
} from "lucide-react";

const pageVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

function DoctorDashboard() {
  const { appointments, updateAppointmentStatus, assessments, moodLogs } = useContext(AppContext);
  const [selectedApt, setSelectedApt] = useState(null);
  const [consultNotes, setConsultNotes] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);

  // Filter appointments for Dr. Sarah Jenkins
  const doctorApts = appointments.filter(a => a.doctorId === "d1" || a.doctorName.includes("Sarah"));
  const pendingApts = doctorApts.filter(a => a.status === "pending");
  const activeApts = doctorApts.filter(a => a.status === "accepted");

  const handleAction = (id, status) => {
    updateAppointmentStatus(id, status);
    if (selectedApt && selectedApt.id === id) {
      setSelectedApt(prev => ({ ...prev, status }));
    }
  };

  const handleSaveNotes = (id) => {
    updateAppointmentStatus(id, "accepted", consultNotes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  const renderProgressBar = (value, colorClass) => (
    <div className="space-y-1.5 text-left">
      <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>Symptom Vector Probability</span>
        <span className="font-extrabold">{value}%</span>
      </div>
      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
        <motion.div 
          className={`h-full rounded-full ${colorClass}`} 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );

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
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Specialist Consultation Portal</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Review patient logs, run diagnostics, and log clinical treatment recommendations.</p>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              
              {/* Left Panel: Lists */}
              <div className="xl:col-span-5 space-y-6">
                
                {/* Pending Requests */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <Users size={16} className="text-purple-600 dark:text-purple-400" />
                    Pending Requests ({pendingApts.length})
                  </h3>

                  {pendingApts.length === 0 ? (
                    <p className="text-xs text-slate-455 text-slate-400 dark:text-slate-500 font-bold py-6 text-center">No pending appointment requests.</p>
                  ) : (
                    <div className="space-y-3">
                      {pendingApts.map((apt) => (
                        <button 
                          key={apt.id} 
                          onClick={() => { setSelectedApt(apt); setConsultNotes(apt.notes || ""); }}
                          className={`w-full p-4 rounded-2xl border transition-all cursor-pointer text-left flex justify-between items-start ${
                            selectedApt?.id === apt.id 
                              ? "bg-purple-500/10 border-purple-500/40 text-purple-700 dark:text-purple-400" 
                              : "bg-slate-50/50 dark:bg-white/[0.02] border-slate-200/60 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.05]"
                          }`}
                        >
                          <div>
                            <h4 className="font-bold text-sm text-slate-800 dark:text-white">{apt.patientName}</h4>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-1 uppercase tracking-wide">{apt.date} &bull; {apt.time}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                            apt.riskLevel === "High" ? "bg-red-500/15 text-red-65 text-red-600 dark:text-red-400" :
                            apt.riskLevel === "Medium" ? "bg-amber-500/15 text-amber-700 dark:text-amber-400" :
                            "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          }`}>
                            {apt.riskLevel} Risk
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Confirmed Appointments */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <Calendar size={16} className="text-indigo-600 dark:text-indigo-400" />
                    Confirmed Listings ({activeApts.length})
                  </h3>

                  {activeApts.length === 0 ? (
                    <p className="text-xs text-slate-455 text-slate-400 dark:text-slate-500 font-bold py-6 text-center">No confirmed appointments.</p>
                  ) : (
                    <div className="space-y-3">
                      {activeApts.map((apt) => (
                        <button 
                          key={apt.id} 
                          onClick={() => { setSelectedApt(apt); setConsultNotes(apt.notes || ""); }}
                          className={`w-full p-4 rounded-2xl border transition-all cursor-pointer text-left flex justify-between items-start ${
                            selectedApt?.id === apt.id 
                              ? "bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-400" 
                              : "bg-slate-50/50 dark:bg-white/[0.02] border-slate-200/60 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.05]"
                          }`}
                        >
                          <div>
                            <h4 className="font-bold text-sm text-slate-800 dark:text-white">{apt.patientName}</h4>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-1 uppercase tracking-wide">{apt.date} &bull; {apt.time}</p>
                          </div>
                          <span className="inline-flex items-center text-[10px] font-black text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 py-1.5 px-3 rounded-full uppercase">
                            Confirmed
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Right Panel: Detailed review */}
              <div className="xl:col-span-7">
                {selectedApt ? (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                    
                    {/* Patient Header */}
                    <div className="flex justify-between items-start pb-6 border-b border-slate-100 dark:border-slate-800">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">Reviewing Profile</span>
                        <h2 className="text-xl font-black text-slate-800 dark:text-white">{selectedApt.patientName}</h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Session: {selectedApt.date} at {selectedApt.time}</p>
                      </div>

                      {selectedApt.status === "pending" ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAction(selectedApt.id, "rejected")}
                            className="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-xl transition cursor-pointer"
                            title="Reject Request"
                          >
                            <X size={16} />
                          </button>
                          <button
                            onClick={() => handleAction(selectedApt.id, "accepted")}
                            className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl transition flex items-center gap-1 text-xs font-bold cursor-pointer"
                          >
                            <Check size={16} />
                            <span>Accept</span>
                          </button>
                        </div>
                      ) : (
                        <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 py-1.5 px-3 rounded-full uppercase tracking-wider">
                          Active Consultation
                        </span>
                      )}
                    </div>

                    {/* AI Insights */}
                    <div className="bg-slate-50/50 dark:bg-white/[0.01] rounded-2xl p-6 border border-slate-100 dark:border-white/[0.04] space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                          <BrainCircuit size={16} className="text-indigo-600 dark:text-indigo-400" />
                          AI Diagnostics Summary
                        </h3>
                        <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                          selectedApt.riskLevel === "High" ? "bg-red-500/10 text-red-700 dark:text-red-400" :
                          selectedApt.riskLevel === "Medium" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" :
                          "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        }`}>
                          {selectedApt.riskLevel} Severity
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {renderProgressBar(selectedApt.riskLevel === "High" ? 82 : 58, "bg-indigo-500")}
                        {renderProgressBar(selectedApt.riskLevel === "High" ? 78 : 48, "bg-purple-500")}
                        {renderProgressBar(selectedApt.riskLevel === "High" ? 85 : 62, "bg-blue-500")}
                        {renderProgressBar(selectedApt.riskLevel === "High" ? 60 : 30, "bg-pink-500")}
                      </div>
                    </div>

                    {/* Patient Baseline logs */}
                    <div className="space-y-4">
                      <h3 className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                        <Activity size={16} className="text-slate-400 dark:text-slate-500" />
                        Patient Baseline Logs
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50/50 dark:bg-white/[0.01] rounded-2xl border border-slate-100 dark:border-white/[0.04] flex items-center gap-3">
                          <Smile className="text-amber-500 shrink-0" size={20} />
                          <div>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Recent Mood</p>
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5">Stable (Avg: 3.8)</p>
                          </div>
                        </div>
                        <div className="p-4 bg-slate-50/50 dark:bg-white/[0.01] rounded-2xl border border-slate-100 dark:border-white/[0.04] flex items-center gap-3">
                          <FileText className="text-indigo-500 shrink-0" size={20} />
                          <div>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Assessments</p>
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5">2 Total logs</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Consultation Notes */}
                    {selectedApt.status === "accepted" && (
                      <div className="space-y-4 pt-2">
                        <div className="flex justify-between items-center">
                          <h3 className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                            <Stethoscope size={16} className="text-indigo-600 dark:text-indigo-400" />
                            Clinical Consultation Notes
                          </h3>
                          {notesSaved && (
                            <span className="text-[10px] font-bold text-emerald-500 animate-pulse">Notes Saved!</span>
                          )}
                        </div>
                        <textarea
                          rows={4}
                          value={consultNotes}
                          onChange={(e) => setConsultNotes(e.target.value)}
                          placeholder="Type diagnoses summary, CBT recommendations, prescription suggestions..."
                          className="w-full bg-slate-50 dark:bg-white/[0.02] border border-slate-205 border-slate-200 dark:border-white/[0.06] rounded-2xl p-4 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-550 focus:border-indigo-500 transition resize-none font-semibold"
                        />
                        <button
                          onClick={() => handleSaveNotes(selectedApt.id)}
                          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm transition shadow-lg shadow-indigo-600/20 cursor-pointer btn-glow"
                        >
                          Save Clinical Notes
                        </button>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm text-center py-28 text-slate-400 space-y-4 flex flex-col items-center justify-center">
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 dark:text-slate-500">
                      <User size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-bold text-slate-700 dark:text-slate-300">No Patient Selected</p>
                      <p className="text-xs text-slate-455 text-slate-400 dark:text-slate-500 max-w-xs mx-auto">Select a patient request from the left list to review diagnostics reports and issue care notes.</p>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
