import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Brain, Mail, Lock, Eye, EyeOff, ShieldAlert, ArrowRight, ArrowLeft } from "lucide-react";

function Login() {
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Quick fill helper links for easy testing
  const handleQuickFill = (targetEmail) => {
    setEmail(targetEmail);
    setPassword("password123");
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email address and password.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const userObj = login(email, password);
        setLoading(false);
        
        // Navigate based strictly on the authenticated user's account role
        const role = userObj.role?.toLowerCase();
        if (role === "admin" || role === "system_admin") {
          navigate("/admin");
        } else if (role === "doctor") {
          navigate("/doctor-dashboard");
        } else {
          navigate("/dashboard");
        }
      } catch (err) {
        setLoading(false);
        setError(err.message || "Invalid credentials.");
      }
    }, 500);
  };

  const inputClass = "w-full pl-11 pr-11 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] rounded-2xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition flex flex-col items-center justify-center py-16 px-6 relative overflow-hidden">
      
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
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Sign in to your account</p>
        </div>

        {/* Validation Alert */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-700 dark:text-red-400 px-4 py-3.5 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2 text-left">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-500">
                <Mail size={16} />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2 text-left">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password</label>
              <Link to="/forgot-password" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-500">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-xl shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Demo Quick Fill Shortcuts */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/[0.06] text-left">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Demo Credentials Quick-fill:
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleQuickFill("patient@psycare.com")}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Patient Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill("doctor@psycare.com")}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-950 hover:text-purple-600 transition-colors cursor-pointer"
            >
              Doctor Demo
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill("admin@psycare.com")}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Admin Demo
            </button>
          </div>
        </div>

        {/* Signup Redirect */}
        <div className="mt-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            Create an Account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;