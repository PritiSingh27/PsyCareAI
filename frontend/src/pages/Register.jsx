import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Brain, User, Mail, Lock, Eye, EyeOff, ShieldAlert, ArrowRight, ArrowLeft, Phone, Calendar, Info, Users, ShieldCheck, CheckCircle2 } from "lucide-react";

function Register() {
  const { register } = useContext(AppContext);
  const navigate = useNavigate();

  const [role, setRole] = useState("patient"); // 'patient' or 'doctor'
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Common Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Patient Fields
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  // Doctor Fields
  const [qualification, setQualification] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [medicalRegistrationNumber, setMedicalRegistrationNumber] = useState("");
  const [hospital, setHospital] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    // General Validation
    if (!name || !email || !password || !confirmPassword || !phone) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Role-specific validation
    if (role === "patient") {
      if (!age || !gender) {
        setError("Please enter your age and gender.");
        return;
      }
    } else if (role === "doctor") {
      if (!qualification || !specialization || !experience || !medicalRegistrationNumber || !hospital) {
        setError("Please provide all clinical credentials and verification proof.");
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      try {
        const fields = {
          name,
          email,
          phone,
          password,
          role
        };

        if (role === "patient") {
          fields.age = age;
          fields.gender = gender;
        } else {
          fields.qualification = qualification;
          fields.specialization = specialization;
          fields.experience = experience;
          fields.medicalRegistrationNumber = medicalRegistrationNumber;
          fields.hospital = hospital;
        }

        const registeredObj = register(fields);
        setLoading(false);
        
        if (role === "doctor" && registeredObj.pendingVerification) {
          setSuccessMsg("Doctor application submitted! Your account is in 'Pending Verification'. Clinical Admin will verify your medical registration number.");
          // Clear inputs
          setName("");
          setEmail("");
          setPhone("");
          setPassword("");
          setConfirmPassword("");
          setQualification("");
          setSpecialization("");
          setExperience("");
          setMedicalRegistrationNumber("");
          setHospital("");
        } else {
          navigate("/dashboard");
        }
      } catch (err) {
        setLoading(false);
        setError(err.message || "Registration failed. Try again.");
      }
    }, 1000);
  };

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] rounded-2xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-550 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold";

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

      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/[0.06] rounded-3xl p-8 shadow-2xl relative z-10 theme-transition">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-600/25 mb-3.5">
            <Brain className="text-white" size={22} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Create Account</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-1">Start tracking and assessing your emotional health</p>
        </div>

        {/* Validation Alert */}
        {error && (
          <div className="bg-red-505 bg-red-500/10 border border-red-500/20 dark:border-red-500/30 text-red-75 text-red-700 dark:text-red-400 px-4 py-3.5 rounded-2xl mb-6 text-xs font-bold flex items-center gap-2 text-left">
            <ShieldAlert size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMsg && (
          <div className="bg-green-500/10 border border-green-500/20 dark:border-green-500/30 text-green-700 dark:text-green-400 px-5 py-4 rounded-2xl mb-6 text-xs font-bold flex items-start gap-3 text-left">
            <CheckCircle2 size={20} className="shrink-0 text-emerald-500 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Role switcher tab */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => { setRole("patient"); setError(""); }}
            className={`py-3.5 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
              role === "patient"
                ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/25"
                : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/80"
            }`}
          >
            👤 Register as Patient
          </button>
          <button
            type="button"
            onClick={() => { setRole("doctor"); setError(""); }}
            className={`py-3.5 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
              role === "doctor"
                ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-600/25"
                : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/80"
            }`}
          >
            👨‍⚕️ Register as Doctor
          </button>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleRegister} className="space-y-4">
          
          {/* General Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                  <User size={15} />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                  <Mail size={15} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                  <Phone size={15} />
                </span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
            </div>

            {/* ROLE: Patient Specific Fields */}
            {role === "patient" && (
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Age</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                    <Calendar size={15} />
                  </span>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="25"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {/* ROLE: Doctor Specific Fields */}
            {role === "doctor" && (
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Medical Registration No.</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                    <ShieldCheck size={15} />
                  </span>
                  <input
                    type="text"
                    value={medicalRegistrationNumber}
                    onChange={(e) => setMedicalRegistrationNumber(e.target.value)}
                    placeholder="MCI-12345"
                    className={inputClass}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Patient Gender */}
          {role === "patient" && (
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-205 dark:border-white/[0.06] rounded-2xl text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold cursor-pointer"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          )}

          {/* Doctor Credentials Details */}
          {role === "doctor" && (
            <div className="space-y-4 pt-2">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Qualification</label>
                  <input
                    type="text"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="MD Psychiatry / M.Phil"
                    className={inputClass.replace("pl-11", "pl-4")}
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Specialization</label>
                  <select
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-205 dark:border-white/[0.06] rounded-2xl text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold cursor-pointer"
                  >
                    <option value="">Select Specialization</option>
                    <option value="Clinical Psychologist">Clinical Psychologist</option>
                    <option value="Psychiatrist">Psychiatrist</option>
                    <option value="Therapist & Counselor">Therapist & Counselor</option>
                    <option value="Neuropsychiatrist">Neuropsychiatrist</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Experience (e.g. 8 years)</label>
                  <input
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="8 years"
                    className={inputClass.replace("pl-11", "pl-4")}
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Hospital / Clinic Affiliation</label>
                  <input
                    type="text"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="Fortis Hospital"
                    className={inputClass.replace("pl-11", "pl-4")}
                  />
                </div>
              </div>

            </div>
          )}

          {/* Password & Confirm */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-550">
                  <Lock size={15} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 chars"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-bold text-slate-505 text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Confirm Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 dark:text-slate-555">
                  <Lock size={15} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Register Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer btn-glow mt-4"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign Up</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-xs text-slate-500 dark:text-slate-400 font-bold mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;