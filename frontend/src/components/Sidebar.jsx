import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import {
  LayoutDashboard,
  Smile,
  Bot,
  ClipboardList,
  CalendarDays,
  FileText,
  User,
  LogOut,
  Shield,
  Home,
  Sparkles
} from "lucide-react";

function Sidebar() {
  const { currentUser, logout } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!currentUser) return null;

  const renderLinks = () => {
    const linkClass = ({ isActive }) =>
      `flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl text-[14px] font-semibold transition-all duration-300 ${
        isActive
          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/25 border-r-4 border-indigo-400"
          : "text-slate-600 dark:text-slate-300 hover:bg-indigo-50/50 dark:hover:bg-white/[0.06] hover:text-indigo-600 dark:hover:text-indigo-400 border-r-4 border-transparent"
      }`;

    switch (currentUser.role) {
      case "admin":
        return (
          <>
            <NavLink to="/admin" className={linkClass}>
              <Shield size={18} />
              <span>Admin Console</span>
            </NavLink>
          </>
        );

      case "doctor":
        return (
          <>
            <NavLink to="/doctor-dashboard" className={linkClass}>
              <LayoutDashboard size={18} />
              <span>Specialist Portal</span>
            </NavLink>
          </>
        );

      case "patient":
      default:
        return (
          <>
            <NavLink to="/dashboard" className={linkClass}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/assessment" className={linkClass}>
              <ClipboardList size={18} />
              <span>AI Assessment</span>
            </NavLink>

            <NavLink to="/mood" className={linkClass}>
              <Smile size={18} />
              <span>Mood Log</span>
            </NavLink>

            <NavLink to="/chat" className={linkClass}>
              <Bot size={18} />
              <span>AI Chat Assistant</span>
            </NavLink>

            <NavLink to="/appointments" className={linkClass}>
              <CalendarDays size={18} />
              <span>Specialists</span>
            </NavLink>

            <NavLink to="/reports" className={linkClass}>
              <FileText size={18} />
              <span>Reports</span>
            </NavLink>
          </>
        );
    }
  };

  return (
    <aside className="glass-card rounded-[24px] p-6 border border-slate-200/50 dark:border-white/[0.06] flex flex-col justify-between h-[calc(100vh-140px)] sticky top-24 shadow-xl theme-transition">
      <div className="space-y-6">
        
        {/* User Card Profile details */}
        <div className="px-3 py-4 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04] rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-white/[0.1]"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-[#080B1A]" />
            </div>
            <div className="truncate text-left">
              <h3 className="font-bold text-sm text-slate-800 dark:text-white truncate">
                {currentUser.name}
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                  {currentUser.role}
                </span>
                {currentUser.role === "doctor" && (
                  <Sparkles size={10} className="text-purple-500 animate-pulse" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Links Navigation */}
        <div className="flex flex-col gap-1.5 text-left">
          <NavLink
            to="/"
            className="flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl text-[14px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] hover:text-indigo-600 dark:hover:text-indigo-400 transition-all border-r-4 border-transparent"
          >
            <Home size={18} />
            <span>Landing Page</span>
          </NavLink>
          
          <div className="h-px bg-slate-200/50 dark:bg-white/[0.06] my-2" />
          
          {renderLinks()}
          
          <div className="h-px bg-slate-200/50 dark:bg-white/[0.06] my-2" />

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl text-[14px] font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/25 border-r-4 border-indigo-400"
                  : "text-slate-600 dark:text-slate-300 hover:bg-indigo-50/50 dark:hover:bg-white/[0.06] hover:text-indigo-600 dark:hover:text-indigo-400 border-r-4 border-transparent"
              }`
            }
          >
            <User size={18} />
            <span>Profile Settings</span>
          </NavLink>
        </div>
      </div>

      {/* Logout button */}
      <div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 w-full px-4.5 py-3.5 rounded-2xl text-[14px] font-bold text-red-65 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;