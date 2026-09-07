import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { 
  Users, 
  Calendar, 
  Check, 
  X, 
  FileText, 
  Stethoscope,
  Activity,
  User,
  ShieldAlert,
  Save,
  CheckCircle2,
  Clock
} from "lucide-react";

function DoctorDashboard() {
  const { appointments, updateAppointmentStatus, assessments, currentUser } = useContext(AppContext);
  const [selectedApt, setSelectedApt] = useState(null);
  const [consultNotes, setConsultNotes] = useState("");
  const [overrideCondition, setOverrideCondition] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);

  // Filter appointments for active clinician
  const doctorApts = appointments
    ? appointments.filter((a) => a.doctorId === "d1" || a.doctorName?.includes("Sarah") || a.doctorId === currentUser?.id)
    : [];

  const pendingApts = doctorApts.filter((a) => a.status === "pending");
  const activeApts = doctorApts.filter((a) => a.status === "accepted");

  const handleAction = (id, status) => {
    updateAppointmentStatus(id, status);
    if (selectedApt && selectedApt.id === id) {
      setSelectedApt((prev) => ({ ...prev, status }));
    }
  };

  const handleSaveNotes = (id) => {
    updateAppointmentStatus(id, "accepted", consultNotes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Clinician Portal Container */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="text-indigo-600 dark:text-indigo-400" size={20} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Clinical Review Portal
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Manage patient consultation queues, review screening flags, and record clinical recommendations.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 rounded-lg text-xs font-semibold border border-indigo-200 dark:border-indigo-800">
                  {doctorApts.length} Total Patients Assigned
                </span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Review Requests</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{pendingApts.length}</p>
                <p className="text-xs text-slate-500 mt-0.5">Requires clinician approval</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Patient Sessions</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{activeApts.length}</p>
                <p className="text-xs text-slate-500 mt-0.5">Accepted consultations</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Clinical Evaluations</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{assessments ? assessments.length : 0}</p>
                <p className="text-xs text-slate-500 mt-0.5">Completed student assessments</p>
              </div>
            </div>

            {/* Two Column Layout: Patient Queue vs Detail Drawer */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              
              {/* Left Column: Patient List Tables */}
              <div className="xl:col-span-5 space-y-6">
                
                {/* Pending Requests */}
                <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <Clock size={15} className="text-amber-500" />
                    <span>Pending Requests ({pendingApts.length})</span>
                  </h2>

                  {pendingApts.length === 0 ? (
                    <p className="text-xs text-slate-500 py-4 text-center">No pending appointment requests.</p>
                  ) : (
                    <div className="space-y-2">
                      {pendingApts.map((apt) => (
                        <div
                          key={apt.id}
                          onClick={() => { setSelectedApt(apt); setConsultNotes(apt.notes || ""); }}
                          className={`p-3.5 rounded-lg border transition-colors cursor-pointer text-xs flex justify-between items-start ${
                            selectedApt?.id === apt.id
                              ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-950 dark:text-indigo-100"
                              : "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                          }`}
                        >
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">{apt.patientName}</p>
                            <p className="text-slate-500 mt-0.5">{apt.date} • {apt.time}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800">
                            {apt.riskLevel || "Pending"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Confirmed Roster */}
                <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <Users size={15} className="text-indigo-600" />
                    <span>Active Roster ({activeApts.length})</span>
                  </h2>

                  {activeApts.length === 0 ? (
                    <p className="text-xs text-slate-500 py-4 text-center">No active accepted patients.</p>
                  ) : (
                    <div className="space-y-2">
                      {activeApts.map((apt) => (
                        <div
                          key={apt.id}
                          onClick={() => { setSelectedApt(apt); setConsultNotes(apt.notes || ""); }}
                          className={`p-3.5 rounded-lg border transition-colors cursor-pointer text-xs flex justify-between items-start ${
                            selectedApt?.id === apt.id
                              ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-950 dark:text-indigo-100"
                              : "bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                          }`}
                        >
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">{apt.patientName}</p>
                            <p className="text-slate-500 mt-0.5">{apt.date} • {apt.time}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800">
                            Active
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Case File & Clinical Note Drawer */}
              <div className="xl:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                {selectedApt ? (
                  <>
                    <div className="flex justify-between items-start pb-4 border-b border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            {selectedApt.patientName}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            ID: {selectedApt.patientId}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Scheduled Session: {selectedApt.date} at {selectedApt.time}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {selectedApt.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleAction(selectedApt.id, "accepted")}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <Check size={14} />
                              <span>Accept Session</span>
                            </button>
                            <button
                              onClick={() => handleAction(selectedApt.id, "cancelled")}
                              className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <X size={14} />
                              <span>Decline</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Patient Screening Overview */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Activity size={14} className="text-indigo-600" />
                        <span>Recent Assessment Screening Indicators</span>
                      </h4>

                      <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/70 dark:border-slate-800 space-y-3 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600 dark:text-slate-400">Risk Priority Tag:</span>
                          <span className="px-2.5 py-0.5 rounded font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300">
                            {selectedApt.riskLevel || "Moderate"} Priority
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600 dark:text-slate-400">Primary Domain Concern:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Stress & Sleep Quality
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clinical Note Form */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <FileText size={14} className="text-indigo-600" />
                        <span>Clinical Notes & Treatment Recommendations</span>
                      </h4>

                      <textarea
                        value={consultNotes}
                        onChange={(e) => setConsultNotes(e.target.value)}
                        placeholder="Enter clinical observations, coping recommendations, or follow-up instructions for the patient..."
                        className="w-full h-32 p-3 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 text-slate-900 dark:text-slate-100"
                      />

                      <div className="flex justify-between items-center pt-1">
                        {notesSaved && (
                          <div className="flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                            <CheckCircle2 size={14} />
                            <span>Clinical notes saved to patient file!</span>
                          </div>
                        )}
                        <button
                          onClick={() => handleSaveNotes(selectedApt.id)}
                          className="ml-auto px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-semibold rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <Save size={14} />
                          <span>Save Case Notes</span>
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="py-24 text-center text-xs text-slate-500 space-y-2">
                    <User size={28} className="mx-auto text-slate-400" />
                    <p className="font-semibold text-slate-700 dark:text-slate-300">Select a Patient Record</p>
                    <p>Click on any pending or active patient in the list to view case details and record notes.</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
