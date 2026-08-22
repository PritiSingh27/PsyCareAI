import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Brain, Mail, Lock, Eye, EyeOff, ShieldAlert, ArrowRight, ArrowLeft, User, Users } from "lucide-react";

function Login() {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [role, setRole] = useState(null); // 'patient' or 'doctor'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Quick fill links for testers
  const handleQuickFill = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "patient") {
      setEmail("patient@psycare.com");
      setPassword("password123");
    } else if (selectedRole === "doctor") {
      setEmail("doctor@psycare.com");
      setPassword("password123");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const userObj = login(email, password, role);
        setLoading(false);
        if (userObj.role === "admin") {
          navigate("/admin");
        } else if (userObj.role === "doctor") {
          navigate("/doctor-dashboard");
        } else {
          navigate("/dashboard");
        }
      } catch (err) {
        setLoading(false);
        setError(err.message || "Invalid credentials.");
      }
    }, 800);
  };

  const handleAdminLoginDirect = () => {
    setRole("admin");
    setEmail("admin@psycare.com");
    setPassword("password123");
  };

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] rounded-2xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition flex flex-col items-center justify-center py-16 px-6 gradient-mesh relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Back to Home link */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </Link>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/[0.06] rounded-3xl p-8 shadow-2xl relative z-10 theme-transition">
        
        {/* Logo header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/25 mb-3.5">
            <Brain className="text-white" size={22} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">PsyCare AI</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Mental Health Triage Platform</p>
        </div>

        {/* Validation Alert */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-700 dark:text-red-400 px-4 py-3.5 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2 text-left">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* STEP 1: Continue As Role Selection */}
        {role === null ? (
          <div className="space-y-6 text-left">
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-center">Continue as</h3>
            
            <div className="grid grid-cols-1 gap-4">
              
              {/* Patient Card Option */}
              <button
                onClick={() => setRole("patient")}
                className="w-full p-6 bg-slate-50/50 dark:bg-white/[0.02] hover:bg-indigo-500/5 border border-slate-200/60 dark:border-white/[0.06] hover:border-indigo-500/30 rounded-2xl text-left flex items-center gap-4 transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <User size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-850 dark:text-white">👤 Patient Log In</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Access assessments, tracking, chatbot.</p>
                </div>
              </button>

              {/* Doctor Card Option */}
              <button
                onClick={() => setRole("doctor")}
                className="w-full p-6 bg-slate-50/50 dark:bg-white/[0.02] hover:bg-purple-500/5 border border-slate-200/60 dark:border-white/[0.06] hover:border-purple-500/30 rounded-2xl text-left flex items-center gap-4 transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Users size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-850 dark:text-white">👨‍⚕️ Doctor Log In</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Manage consultations, view history logs.</p>
                </div>
              </button>

            </div>

            <div className="flex justify-between items-center text-xs font-bold pt-4 text-slate-400 dark:text-slate-550 border-t border-slate-100 dark:border-white/[0.06]">
              <span>Clinical Admin?</span>
              <button 
                onClick={handleAdminLoginDirect}
                className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Admin console log in &rarr;
              </button>
            </div>

          </div>
        ) : (
          /* STEP 2: Role-based Sign In Form */
          <div>
            <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => { setRole(null); setError(""); }}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                &larr; Back to roles
              </button>
              <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-xl">
                {role} mode
              </span>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              
              {/* Email */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password</label>
                  <Link to="/forgot-password" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 dark:text-slate-550 hover:text-slate-600 dark:hover:text-slate-350 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer btn-glow"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Demo Helper autocomplete triggers */}
        <div className="mt-8 border-t border-slate-100 dark:border-white/[0.06] pt-6 space-y-3">
          <p className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 dark:text-slate-550 text-center">
            Demo Credentials Autocomplete
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill("patient")}
              className="px-2 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
            >
              Patient
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill("doctor")}
              className="px-2 py-2.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 dark:text-purple-400 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
            >
              Doctor
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill("admin")}
              className="px-2 py-2.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Register link */}
        <p className="text-center text-xs text-slate-500 dark:text-slate-400 font-bold mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;