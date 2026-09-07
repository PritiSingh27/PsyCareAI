import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { ShieldAlert, ArrowLeft, LayoutDashboard } from "lucide-react";
import Navbar from "../components/Navbar";

function Unauthorized() {
  const { currentUser } = useContext(AppContext);

  const getDashboardPath = () => {
    if (!currentUser) return "/login";
    const role = currentUser.role?.toLowerCase();
    if (role === "admin" || role === "system_admin") return "/admin";
    if (role === "doctor") return "/doctor-dashboard";
    return "/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 flex flex-col theme-transition">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/[0.06] rounded-3xl p-8 shadow-xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-5">
            <ShieldAlert size={32} />
          </div>

          <h1 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight mb-2">
            Access Restricted
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-8 leading-relaxed">
            You don't have permission to access this page. Please return to your authorized dashboard.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              to={getDashboardPath()}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <LayoutDashboard size={18} />
              <span>Go to Dashboard</span>
            </Link>

            <Link
              to="/"
              className="w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Return to Home</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Unauthorized;
