import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Trash2, 
  Plus, 
  Star,
  ShieldAlert,
  Activity
} from "lucide-react";

const pageVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

function AdminDashboard() {
  const { users, doctors, appointments, assessments, approveDoctor } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("users"); // 'users', 'doctors', 'appointments', 'verification'

  const docsCount = doctors.length;
  const pendingCount = appointments.filter(a => a.status === "pending").length;
  
  const totalTests = assessments.length;
  const highRiskCount = assessments.filter(a => a.riskLevel === "High").length;
  const medRiskCount = assessments.filter(a => a.riskLevel === "Medium").length;
  const lowRiskCount = assessments.filter(a => a.riskLevel === "Low").length;

  const getRiskPct = (count) => {
    if (totalTests === 0) return 0;
    return Math.round((count / totalTests) * 100);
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

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-9 space-y-8"
            initial="hidden"
            animate="visible"
            variants={pageVariants}
          >
            
            {/* Header */}
            <div className="text-left space-y-1">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Operations Console</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Monitor wellness trends, check appointments, and manage system directories.</p>
            </div>

            {/* Site Analytics row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: "Patients Registered", val: "5,142", trend: "+12%", color: "text-emerald-500" },
                { label: "Clinicians Listed", val: `${docsCount} Active`, trend: "Verified", color: "text-indigo-500 dark:text-indigo-400" },
                { label: "Appointments Ledger", val: `${appointments.length} Sessions`, trend: `${pendingCount} pending`, color: "text-amber-500" },
                { label: "Diagnostics Run", val: `${totalTests} Reports`, trend: "95% Acc.", color: "text-purple-500" }
              ].map(({ label, val, trend, color }) => (
                <div key={label} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-white/[0.06] shadow-sm flex flex-col justify-between hover-lift theme-transition text-left">
                  <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{label}</span>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white leading-none">{val}</h3>
                    <span className={`text-[10px] font-black ${color}`}>{trend}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Risk Distribution Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
              <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                <TrendingUp size={16} className="text-indigo-600 dark:text-indigo-400" />
                Patient Severity Distribution
              </h3>

              <div className="space-y-5">
                {[
                  { label: "Low Risk (Mild Distress)", pct: getRiskPct(lowRiskCount), color: "bg-emerald-500" },
                  { label: "Medium Risk (Moderate Distress)", pct: getRiskPct(medRiskCount), color: "bg-amber-500" },
                  { label: "High Risk (Severe distress levels)", pct: getRiskPct(highRiskCount), color: "bg-red-500" }
                ].map(({ label, pct, color }) => (
                  <div key={label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-350">
                      <span>{label}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                      <motion.div 
                        className={`${color} h-3 rounded-full`} 
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabbed Entities Manager */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-white/[0.06] shadow-sm overflow-hidden theme-transition">
              
              {/* Tab Selector */}
              <div className="flex bg-slate-50 dark:bg-white/[0.02] border-b border-slate-100 dark:border-white/[0.06] p-2">
                {[
                  { id: "users", label: "Patient Directory" },
                  { id: "doctors", label: "Specialists Catalog" },
                  { id: "appointments", label: "Schedules Ledger" },
                  { id: "verification", label: "Verification Queue" }
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`flex-1 py-3 text-xs font-bold rounded-2xl transition-all cursor-pointer ${
                      activeTab === id 
                        ? "bg-white dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shadow-sm" 
                        : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="p-6">
                
                {/* 1. Users list */}
                {activeTab === "users" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Patient Records</h4>
                      <button className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-md shadow-indigo-600/15 cursor-pointer btn-glow">
                        <Plus size={14} />
                        <span>Add Patient</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto w-full">
                      <table className="table w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="text-slate-400 dark:text-slate-500 font-extrabold border-b border-slate-100 dark:border-slate-800">
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Patient Name</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Email</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Role</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.filter(u => u.role === "patient").map((pat) => (
                            <tr key={pat.id} className="border-b border-slate-100 dark:border-white/[0.04]">
                              <td className="py-4 font-bold text-slate-700 dark:text-slate-200">{pat.name}</td>
                              <td className="py-4 text-slate-500 dark:text-slate-400 font-semibold">{pat.email}</td>
                              <td className="py-4">
                                <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-black text-slate-65 text-slate-600 dark:text-slate-400 uppercase tracking-wider border border-slate-200/50 dark:border-slate-700">
                                  {pat.role}
                                </span>
                              </td>
                              <td className="py-4">
                                <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition cursor-pointer">
                                  <Trash2 size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 2. Doctors list */}
                {activeTab === "doctors" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Clinicians Listings</h4>
                      <button className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-md shadow-indigo-600/15 cursor-pointer btn-glow">
                        <Plus size={14} />
                        <span>Add Specialist</span>
                      </button>
                    </div>

                    <div className="overflow-x-auto w-full">
                      <table className="table w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="text-slate-400 dark:text-slate-500 font-extrabold border-b border-slate-100 dark:border-slate-800">
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Name</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Specialization</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Experience</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Ratings</th>
                          </tr>
                        </thead>
                        <tbody>
                          {doctors.map((doc) => (
                            <tr key={doc.id} className="border-b border-slate-100 dark:border-white/[0.04]">
                              <td className="py-4 font-bold text-slate-700 dark:text-slate-200">{doc.name}</td>
                              <td className="py-4 text-indigo-600 dark:text-indigo-400 font-bold">{doc.specialization}</td>
                              <td className="py-4 text-slate-505 text-slate-550 text-slate-500 dark:text-slate-400 font-semibold">{doc.experience}</td>
                              <td className="py-4">
                                <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-xl font-black text-xs">
                                  <Star size={11} className="fill-current" />
                                  {doc.rating}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. Appointments list */}
                {activeTab === "appointments" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-white uppercase tracking-wider">All Scheduled Bookings</h4>
                    </div>

                    <div className="overflow-x-auto w-full">
                      <table className="table w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="text-slate-400 dark:text-slate-500 font-extrabold border-b border-slate-100 dark:border-slate-800">
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Patient</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Doctor</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Schedule</th>
                            <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {appointments.map((apt) => (
                            <tr key={apt.id} className="border-b border-slate-100 dark:border-white/[0.04]">
                              <td className="py-4 font-bold text-slate-700 dark:text-slate-200">{apt.patientName}</td>
                              <td className="py-4 text-slate-500 dark:text-slate-400 font-semibold">{apt.doctorName}</td>
                              <td className="py-4 text-slate-505 text-slate-550 text-slate-500 dark:text-slate-400 font-semibold">{apt.date} &bull; {apt.time}</td>
                              <td className="py-4">
                                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                                  apt.status === "accepted" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" :
                                  apt.status === "pending" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" :
                                  "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                                }`}>
                                  {apt.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. Verification Queue list */}
                {activeTab === "verification" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Clinicians Verification Queue</h4>
                    </div>

                    {users.filter(u => u.role === "doctor" && u.status === "pending_verification").length === 0 ? (
                      <div className="text-center py-10 bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] rounded-[24px] p-6 text-slate-400">
                        No pending clinician verification requests.
                      </div>
                    ) : (
                      <div className="overflow-x-auto w-full">
                        <table className="table w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="text-slate-400 dark:text-slate-500 font-extrabold border-b border-slate-100 dark:border-slate-800">
                              <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Name</th>
                              <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Credentials</th>
                              <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Reg Number</th>
                              <th className="pb-3 text-xs uppercase tracking-wider font-extrabold">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {users.filter(u => u.role === "doctor" && u.status === "pending_verification").map((doc) => (
                              <tr key={doc.id} className="border-b border-slate-100 dark:border-white/[0.04]">
                                <td className="py-4 font-bold text-slate-700 dark:text-slate-200">
                                  <div>
                                    <p>{doc.name}</p>
                                    <p className="text-[10px] text-slate-400 font-semibold">{doc.email} &bull; {doc.phone}</p>
                                  </div>
                                </td>
                                <td className="py-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
                                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{doc.specialization}</p>
                                  <p>{doc.qualification} &bull; {doc.experience} Exp</p>
                                </td>
                                <td className="py-4 text-xs font-semibold text-slate-65 text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                  <p className="font-extrabold">{doc.medicalRegistrationNumber}</p>
                                  <p className="text-[10px] text-slate-400 font-semibold">{doc.hospital}</p>
                                </td>
                                <td className="py-4">
                                  <button
                                    onClick={() => approveDoctor(doc.id)}
                                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition-all hover:scale-105 active:scale-95"
                                  >
                                    Verify &amp; Approve
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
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

export default AdminDashboard;
