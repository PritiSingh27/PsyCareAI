import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";
import { 
  Brain, 
  LogOut, 
  User, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Monitor, 
  CalendarDays, 
  FileText, 
  Shield, 
  Stethoscope,
  ClipboardList,
  HeartPulse,
  Bot
} from "lucide-react";

function Navbar() {
  const { currentUser, logout } = useContext(AppContext);
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileDropdown(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const getDashboardPath = () => {
    if (!currentUser) return "/login";
    if (currentUser.role === "admin" || currentUser.role === "system_admin") return "/admin";
    if (currentUser.role === "doctor") return "/doctor-dashboard";
    return "/dashboard";
  };

  // Role-aware navigation links matching specifications
  const getNavLinks = () => {
    if (!currentUser) {
      return [
        { label: "Home", to: "/", isRoute: true },
        { label: "Assessment", to: "/assessment", isRoute: true },
        { label: "Consultation", to: "/appointments", isRoute: true },
        { label: "Resources", to: "/chat", isRoute: true },
      ];
    }

    const role = currentUser.role;

    if (role === "patient" || role === "user") {
      return [
        { label: "Home", to: "/", isRoute: true },
        { label: "Dashboard", to: "/dashboard", isRoute: true },
        { label: "Assessment", to: "/assessment", isRoute: true },
        { label: "Daily Mood Log", to: "/mood", isRoute: true },
        { label: "Progress & History", to: "/reports", isRoute: true },
        { label: "Consultation", to: "/appointments", isRoute: true },
        { label: "AI Support Chat", to: "/chat", isRoute: true },
        { label: "Profile", to: "/profile", isRoute: true },
      ];
    }

    if (role === "doctor") {
      return [
        { label: "Dashboard", to: "/doctor-dashboard", isRoute: true },
        { label: "Patients", to: "/doctor-dashboard", isRoute: true },
        { label: "Appointments", to: "/appointments", isRoute: true },
        { label: "Reports", to: "/reports", isRoute: true },
        { label: "Profile", to: "/profile", isRoute: true },
      ];
    }

    if (role === "admin" || role === "system_admin") {
      return [
        { label: "Dashboard", to: "/admin", isRoute: true },
        { label: "Users & Doctors", to: "/admin", isRoute: true },
        { label: "Appointments", to: "/appointments", isRoute: true },
        { label: "Reports", to: "/reports", isRoute: true },
        { label: "Profile", to: "/profile", isRoute: true },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Brain size={20} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              PsyCareAI
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Student Wellbeing Platform
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  isActive
                    ? "bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Icons & User Status */}
        <div className="flex items-center gap-3">
          
          {/* Theme Selector */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500">
            <button
              onClick={() => setTheme("light")}
              className={`p-1 rounded-md transition-colors ${theme === "light" ? "bg-white text-slate-900 shadow-xs" : "hover:text-slate-900"}`}
              title="Light theme"
            >
              <Sun size={14} />
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`p-1 rounded-md transition-colors ${theme === "dark" ? "bg-slate-900 text-white shadow-xs" : "hover:text-slate-900 dark:hover:text-white"}`}
              title="Dark theme"
            >
              <Moon size={14} />
            </button>
          </div>

          {/* User Account / Login State */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-2.5 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-left cursor-pointer"
              >
                <div className="w-7 h-7 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:block text-xs">
                  <p className="font-semibold text-slate-900 dark:text-white leading-none">
                    {currentUser.name}
                  </p>
                  <p className="text-[10px] text-slate-500 capitalize mt-0.5">
                    {currentUser.role}
                  </p>
                </div>
              </button>

              {/* Profile Dropdown */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg py-1.5 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-slate-900 dark:text-white">{currentUser.name}</p>
                    <p className="text-slate-500 truncate mt-0.5">{currentUser.email}</p>
                  </div>

                  <Link
                    to={getDashboardPath()}
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <HeartPulse size={14} />
                    <span>My Dashboard</span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setShowProfileDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <User size={14} />
                    <span>Profile Settings</span>
                  </Link>

                  <div className="border-t border-slate-100 dark:border-slate-800 my-1" />

                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-xs"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 text-xs font-semibold rounded-md ${
                  isActive
                    ? "bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400"
                    : "text-slate-700 dark:text-slate-300"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;