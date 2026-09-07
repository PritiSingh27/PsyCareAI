import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  FileText,
  User,
  LogOut,
  Shield,
  Bot,
  Users,
  Stethoscope,
  HeartPulse
} from "lucide-react";

function Sidebar() {
  const { currentUser, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!currentUser) return null;

  const role = currentUser.role;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
      isActive
        ? "bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-bold border-l-3 border-indigo-600 dark:border-indigo-500"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
    }`;

  const renderNavItems = () => {
    if (role === "admin" || role === "system_admin") {
      return (
        <>
          <NavLink to="/admin" className={linkClass}>
            <LayoutDashboard size={16} />
            <span>Admin Overview</span>
          </NavLink>

          <NavLink to="/admin" className={linkClass}>
            <Users size={16} />
            <span>User Management</span>
          </NavLink>

          <NavLink to="/appointments" className={linkClass}>
            <CalendarDays size={16} />
            <span>System Appointments</span>
          </NavLink>

          <NavLink to="/reports" className={linkClass}>
            <FileText size={16} />
            <span>Activity Reports</span>
          </NavLink>

          <NavLink to="/profile" className={linkClass}>
            <User size={16} />
            <span>System Settings</span>
          </NavLink>
        </>
      );
    }

    if (role === "doctor") {
      return (
        <>
          <NavLink to="/doctor-dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            <span>Doctor Dashboard</span>
          </NavLink>

          <NavLink to="/doctor-dashboard" className={linkClass}>
            <Users size={16} />
            <span>Patient Roster</span>
          </NavLink>

          <NavLink to="/appointments" className={linkClass}>
            <CalendarDays size={16} />
            <span>Schedule & Appointments</span>
          </NavLink>

          <NavLink to="/reports" className={linkClass}>
            <FileText size={16} />
            <span>Clinical History</span>
          </NavLink>

          <NavLink to="/profile" className={linkClass}>
            <User size={16} />
            <span>Specialist Profile</span>
          </NavLink>
        </>
      );
    }

    // Default: Patient / User Menu
    return (
      <>
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={16} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/assessment" className={linkClass}>
          <ClipboardList size={16} />
          <span>Assessment</span>
        </NavLink>

        <NavLink to="/mood" className={linkClass}>
          <HeartPulse size={16} />
          <span>Daily Mood Log</span>
        </NavLink>

        <NavLink to="/reports" className={linkClass}>
          <FileText size={16} />
          <span>Progress & History</span>
        </NavLink>

        <NavLink to="/appointments" className={linkClass}>
          <CalendarDays size={16} />
          <span>Doctor Consultation</span>
        </NavLink>

        <NavLink to="/chat" className={linkClass}>
          <Bot size={16} />
          <span>AI Support Chat</span>
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <User size={16} />
          <span>My Profile</span>
        </NavLink>
      </>
    );
  };

  return (
    <aside className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-[calc(100vh-120px)] sticky top-20 shadow-xs theme-transition">
      <div className="space-y-4">
        
        {/* Profile Card Header */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/60 dark:border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
            {currentUser.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1 text-xs">
            <p className="font-semibold text-slate-900 dark:text-white truncate">
              {currentUser.name}
            </p>
            <p className="text-[11px] text-slate-500 capitalize">
              {currentUser.role} Account
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
            Navigation Menu
          </p>
          {renderNavItems()}
        </div>

      </div>

      {/* Footer Logout */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors cursor-pointer"
        >
          <LogOut size={15} />
          <span>Log Out</span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;