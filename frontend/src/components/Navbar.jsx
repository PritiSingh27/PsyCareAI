import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";
import { Brain, LogOut, LayoutDashboard, User, Menu, X, Bell, Sun, Moon, Monitor, ClipboardList, Smile, Bot, CalendarDays, FileText, Shield, Stethoscope } from "lucide-react";

function Navbar() {
  const { currentUser, logout } = useContext(AppContext);
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileDropdown(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const getDashboardPath = () => {
    if (!currentUser) return "/login";
    if (currentUser.role === "admin") return "/admin";
    if (currentUser.role === "doctor") return "/doctor-dashboard";
    return "/dashboard";
  };

  // Role-aware navigation links
  const getNavLinks = () => {
    if (!currentUser) {
      // Landing page links for guests
      return [
        { label: "Home", to: "/", isRoute: true },
        { label: "Features", href: "#features" },
        { label: "About", href: "#about" },
        { label: "Doctors", href: "#doctors" },
        { label: "Contact", href: "#contact" },
      ];
    }

    if (currentUser.role === "patient") {
      return [
        { label: "Dashboard", to: "/dashboard", isRoute: true },
        { label: "Assessment", to: "/assessment", isRoute: true },
        { label: "Mood Log", to: "/mood", isRoute: true },
        { label: "AI Chat", to: "/chat", isRoute: true },
        { label: "Reports", to: "/reports", isRoute: true },
      ];
    }

    if (currentUser.role === "doctor") {
      return [
        { label: "Dashboard", to: "/doctor-dashboard", isRoute: true },
        { label: "Profile", to: "/profile", isRoute: true },
      ];
    }

    if (currentUser.role === "admin") {
      return [
        { label: "Console", to: "/admin", isRoute: true },
        { label: "Profile", to: "/profile", isRoute: true },
      ];
    }

    return [];
  };

  const navLinks = getNavLinks();

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-slate-200/30 dark:border-white/[0.06] theme-transition">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/25 group-hover:shadow-indigo-600/40 group-hover:scale-105 transition-all duration-300">
            <Brain className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              PsyCare AI
            </h1>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-[0.15em]">
              {currentUser ? `${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Portal` : "Wellness Platform"}
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) =>
            item.isRoute ? (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link px-4 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="nav-link px-4 py-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-3">
          
          {/* Theme Toggler */}
          <div className="flex bg-slate-100/80 dark:bg-white/[0.06] p-1 rounded-xl border border-slate-200/50 dark:border-white/[0.06]">
            {[
              { mode: "light", Icon: Sun, color: "text-amber-500" },
              { mode: "dark", Icon: Moon, color: "text-indigo-400" },
              { mode: "system", Icon: Monitor, color: "text-blue-400" },
            ].map(({ mode, Icon, color }) => (
              <button
                key={mode}
                onClick={() => setTheme(mode)}
                className={`p-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
                  theme === mode
                    ? `bg-white dark:bg-white/10 ${color} shadow-sm`
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                }`}
                title={`${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>

          {currentUser ? (
            <div className="flex items-center gap-3 relative">
              
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfileDropdown(false);
                  }}
                  className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl transition-all cursor-pointer"
                >
                  <Bell size={18} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-5 z-50 animate-fadeIn">
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-4">Notifications</h4>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl border border-indigo-100/50 dark:border-indigo-900/30">
                        <p className="font-semibold text-indigo-900 dark:text-indigo-300 text-sm">AI Risk Assessment Ready</p>
                        <p className="text-indigo-700/80 dark:text-indigo-400/80 mt-0.5 text-xs">Your latest reports have been generated.</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                        <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">Appointment Accepted</p>
                        <p className="text-slate-500 dark:text-slate-400 mt-0.5 text-xs">Dr. Sarah Jenkins confirmed for July 8.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dashboard Link */}
              <Link
                to={getDashboardPath()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 font-semibold text-sm transition-all"
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </Link>

              {/* Profile Avatar */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowProfileDropdown(!showProfileDropdown);
                    setShowNotifications(false);
                  }}
                  className="w-10 h-10 rounded-full border-2 border-indigo-200/50 dark:border-indigo-500/20 overflow-hidden cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400/50 transition-colors"
                >
                  <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </button>

                {showProfileDropdown && (
                  <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-2 z-50 animate-fadeIn">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-sm text-slate-800 dark:text-white">{currentUser.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 capitalize mt-0.5">{currentUser.role}</p>
                    </div>
                    <Link 
                      to="/profile" 
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center gap-2.5 py-3 px-4 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/[0.06] rounded-xl mt-1 transition-colors"
                    >
                      <User size={16} />
                      Profile Settings
                    </Link>
                    <button 
                      onClick={handleLogout} 
                      className="w-full flex items-center gap-2.5 py-3 px-4 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors cursor-pointer"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink
                to="/login"
                className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] font-semibold text-sm transition-all"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] transition-all btn-glow"
              >
                Register
              </NavLink>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl transition-all cursor-pointer"
          >
            {theme === "light" && <Sun size={20} className="text-amber-500" />}
            {theme === "dark" && <Moon size={20} className="text-indigo-400" />}
            {theme === "system" && <Monitor size={20} className="text-blue-400" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] rounded-xl transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white/95 dark:bg-[#080B1A]/95 backdrop-blur-xl border-b border-slate-100 dark:border-white/[0.06] shadow-xl px-6 py-8 flex flex-col gap-5 z-50 animate-fadeIn">
          {navLinks.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="font-medium text-base text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-medium text-base text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {item.label}
              </a>
            )
          )}
          
          <div className="h-px bg-slate-100 dark:bg-white/[0.06] my-1" />

          {currentUser ? (
            <div className="flex flex-col gap-3">
              <Link
                to={getDashboardPath()}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3.5 bg-indigo-600 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-600/20"
              >
                <LayoutDashboard size={18} />
                <span>Go to Dashboard</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 py-3.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-2xl font-semibold cursor-pointer"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-3.5 border border-slate-200 dark:border-white/[0.1] rounded-2xl text-center font-semibold text-slate-700 dark:text-slate-300"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-3.5 bg-indigo-600 text-white rounded-2xl text-center font-semibold shadow-lg shadow-indigo-600/20"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;