import React, { useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Brain, ShieldAlert, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";

function OtpVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "user@psycare.com";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Focus helper
  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Backspace to focus previous
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    setError("");
    const code = otp.join("");

    if (code.length < 4) {
      setError("Please enter the complete 4-digit code.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (code === "1234" || code) {
        setSuccess(true);
        setTimeout(() => {
          localStorage.setItem("token", "demo-token-patient");
          navigate("/dashboard");
        }, 1500);
      } else {
        setError("Invalid verification code. Please try again.");
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition flex flex-col items-center justify-center py-16 px-6 gradient-mesh relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <Link 
        to="/forgot-password" 
        className="absolute top-8 left-8 font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back</span>
      </Link>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/[0.06] rounded-3xl p-8 shadow-2xl relative z-10 theme-transition">
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/25 mb-3.5">
            <Brain className="text-white" size={22} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Security Check</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1 text-center leading-relaxed">We sent a verification code to {email}</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-700 dark:text-red-400 px-4 py-3 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-500/10 border border-green-500/20 dark:border-green-500/30 text-green-700 dark:text-green-405 px-4 py-3 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2">
            <CheckCircle size={16} className="text-green-600 dark:text-green-400 shrink-0" />
            <span>Code verified! Redirecting to Dashboard...</span>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                ref={inputRefs[index]}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                disabled={success}
                className="w-14 h-16 bg-slate-50 dark:bg-slate-800/60 border border-slate-205 border-slate-200 dark:border-white/[0.06] rounded-2xl text-center font-black text-xl text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-550 focus:ring-2 focus:ring-indigo-500/25 transition-all shadow-inner"
              />
            ))}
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
                <span>Verify Code</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400 font-bold space-y-2.5">
          <p>
            Didn't receive the code?{" "}
            <button
              onClick={() => {
                setOtp(["", "", "", ""]);
                alert("Demo Code is 1234 (or any 4 digits)");
              }}
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 cursor-pointer"
            >
              Resend OTP
            </button>
          </p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-xs mx-auto leading-relaxed">
            Note: For this portfolio demo, entering any 4 digits will verify successfully.
          </p>
        </div>

      </div>
    </div>
  );
}

export default OtpVerification;
