import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  UserCheck, 
  Shield, 
  Search,
  Check,
  X,
  Lock,
  Unlock,
  FileText
} from "lucide-react";

function AdminDashboard() {
  const { users, doctors, appointments, assessments, approveDoctor, setUsers } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState("users"); // 'users', 'doctors', 'appointments', 'audit'
  const [searchQuery, setSearchQuery] = useState("");

  const docsCount = doctors ? doctors.length : 0;
  const pendingCount = appointments ? appointments.filter((a) => a.status === "pending").length : 0;
  const totalTests = assessments ? assessments.length : 0;

  const filteredUsers = users ? users.filter((u) => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  ) : [];

  const handleRoleChange = (userId, newRole) => {
    if (!setUsers) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
  };

  const handleToggleBlock = (userId) => {
    if (!setUsers) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === "blocked" ? "active" : "blocked" } : u))
    );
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

          {/* Admin Main Content */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Shield className="text-indigo-600 dark:text-indigo-400" size={20} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    System Administration Console
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Manage platform users, verify clinical staff, monitor evaluation activity, and review audit logs.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700">
                  Role: System Administrator
                </span>
              </div>
            </div>

            {/* Metrics Overview Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-900 p-4.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Registered Accounts</span>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{users ? users.length : 0}</p>
                <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Active directory</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Verified Doctors</span>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{docsCount}</p>
                <p className="text-[11px] text-indigo-600 font-medium mt-0.5">Clinical roster</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Appointments</span>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{appointments ? appointments.length : 0}</p>
                <p className="text-[11px] text-amber-600 font-medium mt-0.5">{pendingCount} pending review</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Evaluations Run</span>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalTests}</p>
                <p className="text-[11px] text-sky-600 font-medium mt-0.5">Dynamic screening tests</p>
              </div>
            </div>

            {/* Entity Management Section */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
              
              {/* Tab Header Bar */}
              <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-2 gap-1 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("users")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "users"
                      ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  User Directory ({users ? users.length : 0})
                </button>
                <button
                  onClick={() => setActiveTab("doctors")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "doctors"
                      ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Doctors Roster ({docsCount})
                </button>
                <button
                  onClick={() => setActiveTab("appointments")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === "appointments"
                      ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Appointments ({appointments ? appointments.length : 0})
                </button>
              </div>

              {/* Tab 1: User Directory */}
              {activeTab === "users" && (
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 max-w-sm">
                    <Search size={15} className="text-slate-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="Search users by name, email, or role..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none text-xs text-slate-900 dark:text-slate-100 focus:outline-none w-full"
                    />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wider">
                        <tr>
                          <th className="p-3">User</th>
                          <th className="p-3">Role</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredUsers.map((u) => (
                          <tr key={u.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                            <td className="p-3">
                              <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                              <div className="text-[11px] text-slate-500">{u.email}</div>
                            </td>
                            <td className="p-3">
                              <select
                                value={u.role}
                                onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs text-slate-800 dark:text-slate-200"
                              >
                                <option value="patient">patient / user</option>
                                <option value="doctor">doctor</option>
                                <option value="admin">admin / system_admin</option>
                              </select>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                u.status === "blocked" 
                                  ? "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300"
                              }`}>
                                {u.status || "active"}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleToggleBlock(u.id)}
                                className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                                  u.status === "blocked"
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                    : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                                }`}
                              >
                                {u.status === "blocked" ? "Unblock" : "Block User"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 2: Doctor Roster */}
              {activeTab === "doctors" && (
                <div className="p-5 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-3">Doctor</th>
                        <th className="p-3">Specialization</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Verification Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {doctors.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{doc.name}</td>
                          <td className="p-3 text-slate-600 dark:text-slate-300">{doc.specialization}</td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Verified Practitioner
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => approveDoctor && approveDoctor(doc.id)}
                              className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 rounded font-semibold text-xs transition-colors cursor-pointer"
                            >
                              Approve License
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Tab 3: Appointments */}
              {activeTab === "appointments" && (
                <div className="p-5 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-3">Patient</th>
                        <th className="p-3">Doctor</th>
                        <th className="p-3">Date & Time</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {appointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{apt.patientName}</td>
                          <td className="p-3 text-slate-600 dark:text-slate-300">{apt.doctorName}</td>
                          <td className="p-3 text-slate-500">{apt.date} at {apt.time}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                              apt.status === "accepted"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                        </tr>
                      ))}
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
}

export default AdminDashboard;
