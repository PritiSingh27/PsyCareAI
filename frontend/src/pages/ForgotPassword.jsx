import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Brain, Mail, ArrowRight, ShieldAlert, CheckCircle, ArrowLeft } from "lucide-react";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate("/otp-verification", { state: { email } });
      }, 1500);
    }, 1000);
  };

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] rounded-2xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition flex flex-col items-center justify-center py-16 px-6 gradient-mesh relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <Link 
        to="/login" 
        className="absolute top-8 left-8 font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Login</span>
      </Link>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/[0.06] rounded-3xl p-8 shadow-2xl relative z-10 theme-transition">
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/25 mb-3.5">
            <Brain className="text-white" size={22} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Reset Password</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">We will send a 4-digit verification code</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-700 dark:text-red-400 px-4 py-3 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2">
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 border border-green-500/20 dark:border-green-500/30 text-green-700 dark:text-green-405 px-4 py-3 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2">
            <CheckCircle size={16} className="text-green-600 dark:text-green-400 shrink-0" />
            <span>OTP sent! Redirecting...</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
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
                placeholder="jane@example.com"
                disabled={success}
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer btn-glow"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Send Verification Code</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 font-bold mt-6">
          Remembered your password?{" "}
          <Link to="/login" className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;
