import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { User, Heart, Shield, Save, CheckCircle, Award, Stethoscope, Building } from "lucide-react";

function Profile() {
  const { currentUser } = useContext(AppContext);
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "+91 98765 43210",
    address: "Mumbai, Maharashtra, India",
    dob: "1998-03-15",
    gender: currentUser?.gender || "Female",
    bloodGroup: "B+",
    emergencyContact: "+91 91234 56789",
    allergies: "None known",
    currentMedications: "None",
    pastDiagnoses: "Generalized Anxiety (2024)",
    therapistNotes: "Patient shows improvement in coping mechanisms. Continue CBT sessions bi-weekly.",
    // Doctor specific fields
    qualification: currentUser?.qualification || "M.Phil Clinical Psychology",
    specialization: currentUser?.specialization || "Clinical Psychologist",
    experience: currentUser?.experience || "8 years",
    hospital: currentUser?.hospital || "Fortis Mind Clinic",
    medicalRegistrationNumber: currentUser?.medicalRegistrationNumber || "PR12345",
    bio: currentUser?.bio || "Empathetic specialist in anxiety, depression, and cognitive behavioral therapy (CBT)."
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass = "w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-slate-700 dark:text-slate-200 font-medium focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-600/50 focus:ring-1 focus:ring-indigo-500 dark:focus:ring-indigo-600/30 transition placeholder:text-slate-400 dark:placeholder:text-slate-500";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden relative">
      <Navbar />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          <div className="lg:col-span-9 space-y-12">
            
            {/* Header */}
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div className="text-left">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Profile Settings</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Manage your professional credentials and settings</p>
              </div>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-5 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-md shadow-indigo-600/15 transition-all cursor-pointer btn-glow"
              >
                {saved ? <CheckCircle size={16} /> : <Save size={16} />}
                <span>{saved ? "Saved!" : "Save Changes"}</span>
              </button>
            </div>

            {/* Profile Avatar Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm theme-transition">
              <div className="flex items-center gap-6 pb-2">
                <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/40 overflow-hidden border-4 border-indigo-100 dark:border-indigo-900/40 shrink-0">
                  <img src={currentUser?.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">{currentUser?.name}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-bold capitalize mt-0.5">{currentUser?.role} Account</p>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-extrabold mt-1">{currentUser?.email}</p>
                </div>
              </div>
            </div>

            {/* Form Fields: Patient vs Doctor */}
            {currentUser?.role === "doctor" ? (
              /* DOCTOR FIELDS */
              <>
                <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                  <h3 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <Award size={16} className="text-indigo-600 dark:text-indigo-400" /> Professional Credentials
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Medical Registration Number</label>
                      <input value={formData.medicalRegistrationNumber} onChange={e => handleChange("medicalRegistrationNumber", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Qualification</label>
                      <input value={formData.qualification} onChange={e => handleChange("qualification", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Specialization</label>
                      <input value={formData.specialization} onChange={e => handleChange("specialization", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Experience</label>
                      <input value={formData.experience} onChange={e => handleChange("experience", e.target.value)} className={inputClass} />
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                  <h3 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <Building size={16} className="text-indigo-600 dark:text-indigo-400" /> Affiliations &amp; Bio
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Hospital/Clinic Name</label>
                      <input value={formData.hospital} onChange={e => handleChange("hospital", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone</label>
                      <input value={formData.phone} onChange={e => handleChange("phone", e.target.value)} className={inputClass} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Doctor Bio</label>
                    <textarea value={formData.bio} onChange={e => handleChange("bio", e.target.value)} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </div>
              </>
            ) : (
              /* PATIENT FIELDS */
              <>
                <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                  <h3 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <User size={16} className="text-indigo-600 dark:text-indigo-400" /> Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Full Name</label>
                      <input value={formData.name} onChange={e => handleChange("name", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email</label>
                      <input value={formData.email} onChange={e => handleChange("email", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone</label>
                      <input value={formData.phone} onChange={e => handleChange("phone", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date of Birth</label>
                      <input type="date" value={formData.dob} onChange={e => handleChange("dob", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Gender</label>
                      <select value={formData.gender} onChange={e => handleChange("gender", e.target.value)} className={inputClass}>
                        <option>Female</option>
                        <option>Male</option>
                        <option>Non-binary</option>
                        <option>Prefer not to say</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Address</label>
                      <input value={formData.address} onChange={e => handleChange("address", e.target.value)} className={inputClass} />
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
                  <h3 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                    <Heart size={16} className="text-pink-500 dark:text-pink-400" /> Medical Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Blood Group</label>
                      <input value={formData.bloodGroup} onChange={e => handleChange("bloodGroup", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Emergency Contact</label>
                      <input value={formData.emergencyContact} onChange={e => handleChange("emergencyContact", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Known Allergies</label>
                      <input value={formData.allergies} onChange={e => handleChange("allergies", e.target.value)} className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Current Medications</label>
                      <input value={formData.currentMedications} onChange={e => handleChange("currentMedications", e.target.value)} className={inputClass} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Past Diagnoses</label>
                    <textarea value={formData.pastDiagnoses} onChange={e => handleChange("pastDiagnoses", e.target.value)} rows={2} className={`${inputClass} resize-none`} />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Therapist Notes</label>
                    <textarea value={formData.therapistNotes} onChange={e => handleChange("therapistNotes", e.target.value)} rows={3} className={`${inputClass} resize-none`} />
                  </div>
                </div>
              </>
            )}

            {/* Account Settings */}
            <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm space-y-6 text-left theme-transition">
              <h3 className="text-sm font-extrabold text-slate-850 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                <Shield size={16} className="text-blue-600 dark:text-blue-400" /> Security &amp; Preferences
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl">
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Email Notifications</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Receive reminders and appointment updates</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 dark:after:border-slate-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl">
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Two-Factor Authentication</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Add extra security layer to your account</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 dark:after:border-slate-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.06] rounded-2xl">
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Data Export</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">Download all your records as a secure JSON file</p>
                  </div>
                  <button className="px-4 py-2.5 bg-slate-800 dark:bg-slate-700 text-white rounded-xl text-xs font-bold hover:bg-slate-900 dark:hover:bg-slate-600 transition-all cursor-pointer">Export Data</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;