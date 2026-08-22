import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Search, Star, Clock, CalendarDays, Filter } from "lucide-react";

function DoctorConsultation() {
  const { doctors } = useContext(AppContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpec, setSelectedSpec] = useState("All");
  const [selectedExp, setSelectedExp] = useState("All");

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      searchTerm.trim() === "" ||
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSpec =
      selectedSpec === "All" || doc.specialization === selectedSpec;

    let matchesExp = true;
    if (selectedExp !== "All") {
      const years = parseInt(doc.experience, 10) || 0;
      if (selectedExp === "5+") matchesExp = years >= 5;
      if (selectedExp === "10+") matchesExp = years >= 10;
    }

    return matchesSearch && matchesSpec && matchesExp;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden relative">
      <Navbar />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content with 48px spacing between dashboard sections (space-y-12) */}
          <div className="lg:col-span-9 space-y-12">

            {/* Header */}
            <div className="text-left space-y-2">
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Find a Specialist
              </h1>
              <p className="text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                Browse certified mental health professionals and book your consultation
              </p>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white dark:bg-slate-900 rounded-[24px] p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-sm theme-transition">
              <div className="flex flex-col md:flex-row items-center gap-6">

                {/* Search Input */}
                <div className="relative flex-1 w-full text-left">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  />
                  <input
                    type="text"
                    placeholder="Search by name or specialization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-[20px] bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold"
                  />
                </div>

                {/* Specialization Dropdown */}
                <div className="relative w-full md:w-auto text-left">
                  <Filter
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-550 pointer-events-none"
                  />
                  <select
                    value={selectedSpec}
                    onChange={(e) => setSelectedSpec(e.target.value)}
                    className="w-full md:w-56 pl-11 pr-4 py-4 rounded-[20px] bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] text-sm text-slate-700 dark:text-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold cursor-pointer"
                  >
                    <option value="All">All Specializations</option>
                    <option value="Clinical Psychologist">Clinical Psychologist</option>
                    <option value="Psychiatrist">Psychiatrist</option>
                    <option value="Therapist & Counselor">Therapist &amp; Counselor</option>
                    <option value="Neuropsychiatrist">Neuropsychiatrist</option>
                  </select>
                </div>

                {/* Experience Dropdown */}
                <div className="relative w-full md:w-auto text-left">
                  <Clock
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-555 pointer-events-none"
                  />
                  <select
                    value={selectedExp}
                    onChange={(e) => setSelectedExp(e.target.value)}
                    className="w-full md:w-44 pl-11 pr-4 py-4 rounded-[20px] bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-white/[0.06] text-sm text-slate-700 dark:text-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-all font-semibold cursor-pointer"
                  >
                    <option value="All">All Experience</option>
                    <option value="5+">5+ years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Doctor Cards Grid (Gap 32px) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="bg-white dark:bg-slate-900 rounded-[24px] overflow-hidden border border-slate-200/60 dark:border-white/[0.06] shadow-sm hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 theme-transition"
                  >
                    {/* Top Section — Avatar & Rating Badge */}
                    <div className="relative">
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="h-56 w-full object-cover"
                      />
                      <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-full px-3 py-1.5 shadow-sm">
                        <Star
                          size={14}
                          className="text-amber-400 fill-amber-400"
                        />
                        <span className="text-xs font-black text-slate-700 dark:text-slate-200">
                          {doc.rating}
                        </span>
                      </div>
                    </div>

                    {/* Body - Padding 32px (p-8) */}
                    <div className="p-8 space-y-4 text-left">
                      <h3 className="font-extrabold text-xl text-slate-800 dark:text-white leading-tight">
                        {doc.name}
                      </h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wide">
                        {doc.specialization}
                      </p>

                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-sm text-slate-550 dark:text-slate-400 font-semibold">
                          <Clock size={14} />
                          {doc.experience}
                        </span>
                        <span className="text-sm text-slate-400 dark:text-slate-500 font-medium">
                          • {doc.reviews} reviews
                        </span>
                      </div>

                      <p className="font-black text-slate-900 dark:text-white text-lg">
                        {doc.price}
                      </p>

                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 font-medium">
                        {doc.bio}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="px-8 pb-8">
                      <Link
                        to={`/book-appointment?doctor=${doc.id}`}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-2xl transition shadow-sm shadow-indigo-600/15 cursor-pointer btn-glow"
                      >
                        <CalendarDays size={16} />
                        <span>Book Appointment</span>
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="md:col-span-2 text-center py-20 bg-white dark:bg-slate-900 rounded-[24px] border border-slate-200/60 dark:border-white/[0.06] p-8">
                  <Search size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                  <h3 className="text-lg font-bold text-slate-550 dark:text-slate-400">
                    No specialists found
                  </h3>
                  <p className="text-sm text-slate-400 dark:text-slate-500 mt-2 font-semibold">
                    Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorConsultation;
