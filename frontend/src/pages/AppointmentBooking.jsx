import React, { useState, useContext, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { CalendarDays, Clock, CheckCircle, Star, User, Check, ArrowRight, ShieldAlert } from "lucide-react";

function AppointmentBooking() {
  const { doctors, bookAppointment } = useContext(AppContext);
  const [searchParams] = useSearchParams();

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const doctorParam = searchParams.get("doctor");
    if (doctorParam && doctors && doctors.length > 0) {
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
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Booking Content Container */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <CalendarDays className="text-indigo-600 dark:text-indigo-400" size={20} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Schedule Doctor Consultation
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Book a confidential 1-on-1 session with a campus clinician or specialist.
                </p>
              </div>

              <Link
                to="/appointments"
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                View Existing Bookings
              </Link>
            </div>

            {/* Success Feedback View */}
            {showSuccess ? (
              <div className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs text-center space-y-5 py-12">
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle size={30} />
                </div>
                
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Consultation Request Submitted!
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Your session request with <strong>{selectedDoctor?.name}</strong> on <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong> has been submitted. The doctor will review and confirm your session.
                  </p>
                </div>

                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={handleBookAnother}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Book Another Session
                  </button>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    Return to Dashboard
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {/* Step 1: Doctor Selection */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">1</span>
                    <h2 className="text-base font-semibold text-slate-900 dark:text-white">Select a Specialist</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {doctors && doctors.map((doc) => {
                      const isSelected = selectedDoctor?.id === doc.id;
                      return (
                        <div
                          key={doc.id}
                          onClick={() => setSelectedDoctor(doc)}
                          className={`p-4 rounded-xl border transition-colors cursor-pointer text-xs flex items-start gap-3.5 ${
                            isSelected
                              ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 text-indigo-950 dark:text-indigo-100"
                              : "bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                          }`}
                        >
                          <img
                            src={doc.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150"}
                            alt={doc.name}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <h3 className="font-semibold text-slate-900 dark:text-white truncate">{doc.name}</h3>
                              {isSelected && <Check size={16} className="text-indigo-600 shrink-0" />}
                            </div>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">{doc.specialization}</p>
                            <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                              <span>Experience: {doc.experience || "8 yrs"}</span>
                              <span>Fee: {doc.price || "Free (Campus)"}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Date & Time Selection */}
                {selectedDoctor && (
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">2</span>
                      <h2 className="text-base font-semibold text-slate-900 dark:text-white">Choose Date & Time Slot</h2>
                    </div>

                    {/* Date Picker Buttons */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Available Dates</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                        {upcomingDates.map((dateObj) => {
                          const dateStr = formatDateValue(dateObj);
                          const dayName = dateObj.toLocaleDateString("en-US", { weekday: "short" });
                          const monthDay = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                          const isSelected = selectedDate === dateStr;

                          return (
                            <button
                              key={dateStr}
                              onClick={() => setSelectedDate(dateStr)}
                              className={`p-2.5 rounded-lg border text-center transition-colors cursor-pointer text-xs ${
                                isSelected
                                  ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              <div className="text-[11px] opacity-80">{dayName}</div>
                              <div className="font-bold mt-0.5">{monthDay}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slot Buttons */}
                    {selectedDate && (
                      <div className="space-y-2 pt-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Select Time Slot</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {["9:00 AM", "10:30 AM", "11:30 AM", "2:00 PM", "3:30 PM", "4:30 PM"].map((slot) => {
                            const isSelected = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                onClick={() => setSelectedTime(slot)}
                                className={`p-2.5 rounded-lg border text-center transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5 ${
                                  isSelected
                                    ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                                    : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300"
                                }`}
                              >
                                <Clock size={14} />
                                <span>{slot}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Final Confirm Button */}
                    {selectedDate && selectedTime && (
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                        <button
                          onClick={handleConfirmBooking}
                          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition-colors shadow-xs flex items-center gap-2 cursor-pointer"
                        >
                          <span>Confirm Booking with {selectedDoctor.name}</span>
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default AppointmentBooking;
