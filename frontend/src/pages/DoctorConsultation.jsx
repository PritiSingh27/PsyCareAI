import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Search, Star, Clock, CalendarDays, Filter, Stethoscope, ArrowRight } from "lucide-react";

function DoctorConsultation() {
  const { doctors } = useContext(AppContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpec, setSelectedSpec] = useState("All");

  const filteredDoctors = doctors ? doctors.filter((doc) => {
    const matchesSearch =
      searchTerm.trim() === "" ||
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpec =
      selectedSpec === "All" || doc.specialization === selectedSpec;

    return matchesSearch && matchesSpec;
  }) : [];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="text-indigo-600 dark:text-indigo-400" size={20} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Campus Mental Health Specialists
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Connect with licensed psychiatrists, clinical psychologists, and student counselors.
                </p>
              </div>

              <Link
                to="/book-appointment"
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs flex items-center gap-1.5"
              >
                <CalendarDays size={15} />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Search & Filter Controls */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search doctor by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:w-56">
                <select
                  value={selectedSpec}
                  onChange={(e) => setSelectedSpec(e.target.value)}
                  className="w-full py-2 px-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none"
                >
                  <option value="All">All Specializations</option>
                  <option value="Clinical Psychologist">Clinical Psychologist</option>
                  <option value="Psychiatrist">Psychiatrist</option>
                  <option value="Therapist & Counselor">Therapist & Counselor</option>
                  <option value="Neuropsychiatrist">Neuropsychiatrist</option>
                </select>
              </div>
            </div>

            {/* Specialist Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start gap-3.5">
                    <img
                      src={doc.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150"}
                      alt={doc.name}
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="space-y-1 min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white truncate">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        {doc.specialization}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 pt-0.5">
                        <span>Experience: {doc.experience || "8 yrs"}</span>
                        <span>Rating: {doc.rating || "4.9"} ★</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {doc.bio || "Specialist providing cognitive behavioral therapy and supportive mental health care."}
                  </p>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Fee: {doc.price || "Free (Campus Services)"}
                    </span>
                    <Link
                      to={`/book-appointment?doctor=${doc.id}`}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-1"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DoctorConsultation;
