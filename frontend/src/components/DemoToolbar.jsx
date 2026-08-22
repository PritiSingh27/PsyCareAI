import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Users, User, Shield, Info, RotateCcw } from "lucide-react";

function DemoToolbar() {
  const { currentUser, forceSwitchRole, clearSession } = useContext(AppContext);

  if (!currentUser) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 glass-panel shadow-2xl rounded-2xl p-3 border border-indigo-200/20 dark:border-white/[0.06] flex flex-col md:flex-row items-center gap-3 max-w-lg theme-transition">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1 border-r border-slate-200 dark:border-white/[0.06] pr-3 shrink-0">
        <Info size={14} className="text-indigo-500 dark:text-indigo-400" />
        <span>Demo Sync</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => forceSwitchRole("patient")}
          className={`flex items-center gap-1 text-[11px] px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
            currentUser.role === "patient"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
              : "bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-white/[0.06]"
          }`}
        >
          <User size={12} />
          <span>Patient</span>
        </button>

        <button
          onClick={() => forceSwitchRole("doctor")}
          className={`flex items-center gap-1 text-[11px] px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
            currentUser.role === "doctor"
              ? "bg-purple-600 text-white shadow-md shadow-purple-600/25"
              : "bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-white/[0.06]"
          }`}
        >
          <Users size={12} />
          <span>Doctor</span>
        </button>

        <button
          onClick={() => forceSwitchRole("admin")}
          className={`flex items-center gap-1 text-[11px] px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
            currentUser.role === "admin"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
              : "bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-white/[0.06]"
          }`}
        >
          <Shield size={12} />
          <span>Admin</span>
        </button>

        <button
          onClick={clearSession}
          title="Reset Session Data"
          className="flex items-center justify-center p-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-xl transition-all border border-red-500/20 cursor-pointer"
        >
          <RotateCcw size={12} />
        </button>
      </div>

      <div className="hidden sm:flex items-center gap-1.5 border-l border-slate-200 dark:border-white/[0.06] pl-3 text-[10px] text-slate-400 dark:text-slate-500 font-semibold shrink-0">
        <span>Active:</span>
        <span className="font-bold text-slate-700 dark:text-slate-200 truncate max-w-[80px]">
          {currentUser.name.split(" ")[0]}
        </span>
      </div>
    </div>
  );
}

export default DemoToolbar;
