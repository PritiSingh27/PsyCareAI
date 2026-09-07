import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { 
  ClipboardCheck, 
  CalendarDays, 
  Bot, 
  TrendingUp, 
  HeartPulse, 
  ChevronRight, 
  Clock, 
  ShieldAlert,
  ArrowRight,
  Sparkles,
  FileText
} from "lucide-react";

function Dashboard() {
  const { currentUser, assessments, appointments } = useContext(AppContext);

  // Time-based greeting helper
  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return "Good Morning";
    if (hrs < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Latest assessment data
  const latestAssessment = assessments && assessments.length > 0 ? assessments[assessments.length - 1] : null;
  
  // Appointments filtering
  const userAppointments = appointments ? appointments.filter((a) => a.patientId === currentUser?.id || a.patientName === currentUser?.name) : [];
  const upcomingAppointment = userAppointments.find((a) => a.status === "accepted" || a.status === "pending");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Dashboard Panel */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Header Greeting Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {currentDate}
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
                  {getGreeting()}, {currentUser?.name || "Student"}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Welcome to your PsyCareAI personal wellbeing portal.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <Link
                  to="/assessment"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
                >
                  <ClipboardCheck size={16} />
                  <span>Start New Assessment</span>
                </Link>
              </div>
            </div>

            {/* Core Metrics Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              
              {/* Wellness Status Card */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Current Wellness Status
                  </span>
                  <HeartPulse size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {latestAssessment ? latestAssessment.riskLevel : "Not Evaluated"}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {latestAssessment ? `Evaluated on ${latestAssessment.date}` : "Take your first screening evaluation"}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <Link to="/reports" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                    <span>View Progress History</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Latest Screening Score Card */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Latest Evaluation Score
                  </span>
                  <TrendingUp size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {latestAssessment ? `${latestAssessment.percentageScore || Math.round((latestAssessment.score / 30) * 100)}%` : "N/A"}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {latestAssessment ? `Highest area: ${latestAssessment.highestCategory || "General"}` : "No score recorded yet"}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <Link to="/risk-report" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                    <span>View Latest Screening Details</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>

              {/* Appointments Status Card */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Doctor Consultations
                  </span>
                  <CalendarDays size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {upcomingAppointment ? "Upcoming Session" : "No Pending Sessions"}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {upcomingAppointment ? `${upcomingAppointment.doctorName} (${upcomingAppointment.date})` : "Schedule a session with a campus clinician"}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <Link to="/appointments" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                    <span>Book or View Consultations</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>

            </div>

            {/* Quick Actions & Recommended Steps */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Quick Action Pillars */}
              <div className="md:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Recommended Actions & Tools
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Key features to support your mental health routine
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    to="/assessment"
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200/70 dark:border-slate-800 transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div className="w-8 h-8 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                      <ClipboardCheck size={18} />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                        Take Wellbeing Evaluation
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Adaptive 12-question screening test
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/appointments"
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200/70 dark:border-slate-800 transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div className="w-8 h-8 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center">
                      <CalendarDays size={18} />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                        Book Doctor Session
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Connect with campus healthcare staff
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/reports"
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200/70 dark:border-slate-800 transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div className="w-8 h-8 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                        Track Progress & Trends
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        View historical evaluation reports
                      </p>
                    </div>
                  </Link>

                  <Link
                    to="/chat"
                    className="p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200/70 dark:border-slate-800 transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div className="w-8 h-8 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                      <Bot size={18} />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                        AI Supportive Companion
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Guided exercises & reflection prompts
                      </p>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Recent Activity Log */}
              <div className="md:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Evaluation History
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Your completed screening attempts
                  </p>
                </div>

                <div className="space-y-2.5">
                  {assessments && assessments.length > 0 ? (
                    assessments.slice(-3).reverse().map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">
                            Wellbeing Evaluation
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {item.date} • Score: {item.percentageScore || Math.round((item.score / 30) * 100)}%
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {item.riskLevel}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      No assessment attempts recorded yet.
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Emergency SOS Banner */}
            <div className="p-5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
              <div className="flex items-start gap-3">
                <ShieldAlert size={20} className="text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Need Immediate Emotional Support or Crisis Assistance?
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                    Connect 24/7 with Tele-MANAS student helpline (14416 / 1800-891-4416) or view crisis resources.
                  </p>
                </div>
              </div>
              <a
                href="tel:14416"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold rounded-lg transition-colors shrink-0"
              >
                Call Helpline 14416
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;