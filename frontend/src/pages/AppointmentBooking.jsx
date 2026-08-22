import React, { useState, useContext, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { CalendarDays, Clock, CheckCircle, Star, User, X } from "lucide-react";

function AppointmentBooking() {
  const { doctors, bookAppointment } = useContext(AppContext);
  const [searchParams] = useSearchParams();

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const doctorParam = searchParams.get("doctor");
    if (doctorParam && doctors.length > 0) {
      const found = doctors.find((d) => d.id === doctorParam);
      if (found) setSelectedDoctor(found);
    }
  }, [searchParams, doctors]);

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const upcomingDates = generateDates();

  const formatDateValue = (date) => date.toISOString().split("T")[0];

  const handleConfirmBooking = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) return;
    bookAppointment(selectedDoctor.id, selectedDate, selectedTime);
    setShowSuccess(true);
  };

  const handleBookAnother = () => {
    setSelectedDoctor(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setShowSuccess(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-8">

            {/* Header */}
            <div className="glass-card rounded-3xl p-8 border border-white dark:border-slate-800 bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 relative overflow-hidden theme-transition">
              <div className="space-y-3 z-10 relative">
                <h1 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
                  <CalendarDays className="text-indigo-500 dark:text-indigo-400" size={32} />
                  Book an Appointment
                </h1>
                <p className="text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  Select a doctor, pick a date, choose a time slot — and you're all set for professional support.
                </p>
              </div>
              <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-indigo-100/40 dark:bg-indigo-950/20 rounded-full blur-3xl" />
            </div>

            {/* Step 1 – Select Doctor */}
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-black">1</span>
                Select a Doctor
              </h2>

              {selectedDoctor ? (
                <div className="glass-card rounded-3xl p-6 border border-indigo-200 dark:border-indigo-800/40 bg-gradient-to-br from-indigo-50/60 to-white dark:from-indigo-950/20 dark:to-slate-900 flex items-center gap-5 relative theme-transition">
                  <img
                    src={selectedDoctor.avatar}
                    alt={selectedDoctor.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-200 dark:ring-indigo-800/40"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">{selectedDoctor.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{selectedDoctor.specialization}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Star className="text-amber-400 fill-amber-400" size={14} />
                      <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{selectedDoctor.rating}</span>
                      <span className="text-sm text-slate-400 dark:text-slate-500 ml-1">({selectedDoctor.reviews} reviews)</span>
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedDoctor(null); setSelectedTime(null); }}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {doctors.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => { setSelectedDoctor(doc); setSelectedTime(null); }}
                      className="glass-card rounded-3xl p-5 border border-white dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800/40 hover:shadow-lg transition-all duration-300 flex items-center gap-4 text-left group cursor-pointer theme-transition"
                    >
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-100 dark:ring-slate-700 group-hover:ring-indigo-200 dark:group-hover:ring-indigo-800/40 transition-all"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white truncate">{doc.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{doc.specialization}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <Star className="text-amber-400 fill-amber-400" size={12} />
                          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{doc.rating}</span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 ml-1">{doc.price}</span>
                        </div>
                      </div>
                      <User className="text-slate-300 dark:text-slate-600 group-hover:text-indigo-400 transition-colors" size={20} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2 – Select Date */}
            {selectedDoctor && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-black">2</span>
                  Choose a Date
                </h2>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
                  {upcomingDates.map((date) => {
                    const dateVal = formatDateValue(date);
                    const isSelected = selectedDate === dateVal;
                    return (
                      <button
                        key={dateVal}
                        onClick={() => setSelectedDate(dateVal)}
                        className={`bg-white dark:bg-slate-900 border rounded-2xl p-4 text-center transition-all duration-200 hover:shadow-md cursor-pointer theme-transition ${
                          isSelected
                            ? "bg-indigo-500 dark:bg-indigo-600 border-indigo-500 dark:border-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-950/30"
                            : "border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700"
                        }`}
                      >
                        <p className={`text-xs font-bold uppercase tracking-wide ${isSelected ? "text-indigo-100" : "text-slate-400 dark:text-slate-500"}`}>
                          {date.toLocaleDateString("en-US", { weekday: "short" })}
                        </p>
                        <p className={`text-xl font-black mt-1 ${isSelected ? "text-white" : "text-slate-700 dark:text-slate-200"}`}>
                          {date.getDate()}
                        </p>
                        <p className={`text-xs font-semibold mt-0.5 ${isSelected ? "text-indigo-100" : "text-slate-400 dark:text-slate-500"}`}>
                          {date.toLocaleDateString("en-US", { month: "short" })}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3 – Select Time Slot */}
            {selectedDoctor && selectedDate && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-black">3</span>
                  Pick a Time Slot
                </h2>

                <div className="flex flex-wrap gap-3">
                  {selectedDoctor.availability.map((slot) => {
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`px-5 py-3 rounded-full text-sm font-bold border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-indigo-500 dark:bg-indigo-600 border-indigo-500 dark:border-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-950/30"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400"
                        }`}
                      >
                        <Clock size={14} className={`inline mr-2 -mt-0.5 ${isSelected ? "text-white" : "text-slate-400 dark:text-slate-500"}`} />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Confirm & Book Summary */}
            {selectedDoctor && selectedDate && selectedTime && (
              <div className="glass-card rounded-3xl p-8 border border-indigo-100 dark:border-indigo-800/30 bg-gradient-to-br from-indigo-50/40 to-purple-50/30 dark:from-indigo-950/20 dark:to-purple-950/10 space-y-6 theme-transition">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <CheckCircle className="text-green-500 dark:text-green-400" size={22} />
                  Appointment Summary
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/80 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 theme-transition">
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-2">Doctor</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{selectedDoctor.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{selectedDoctor.specialization}</p>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 theme-transition">
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-2">Date</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="bg-white/80 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-700 theme-transition">
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-2">Time Slot</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{selectedTime}</p>
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-200 dark:shadow-indigo-950/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative border border-slate-200 dark:border-slate-800 theme-transition animate-fadeIn">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-50 dark:bg-green-950/20 flex items-center justify-center">
                <CheckCircle className="text-green-500 dark:text-green-400" size={48} />
              </div>
            </div>

            <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-3">Appointment Booked!</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-5">
              Your appointment with <span className="font-bold text-slate-700 dark:text-slate-200">{selectedDoctor?.name}</span> on{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {selectedDate &&
                  new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
              </span>{" "}
              at <span className="font-bold text-slate-700 dark:text-slate-200">{selectedTime}</span> has been successfully booked.
            </p>

            <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">Status: Pending Approval</span>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to="/dashboard"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-200 dark:shadow-indigo-950/30 hover:shadow-xl transition-all duration-300 inline-block"
              >
                View Dashboard
              </Link>
              <button
                onClick={handleBookAnother}
                className="w-full py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-300 cursor-pointer"
              >
                Book Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppointmentBooking;
