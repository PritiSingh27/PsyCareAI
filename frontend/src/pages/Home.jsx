import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { 
  Brain, 
  Smile, 
  Bot, 
  Users, 
  ShieldCheck, 
  HeartPulse, 
  PhoneCall, 
  CalendarDays, 
  FileText, 
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Lock,
  ChevronRight
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <HeartPulse size={14} />
            <span>Campus Student Mental Health Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Supportive Mental Health Evaluation & Professional Care
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            PsyCareAI provides students with a safe, confidential environment to assess emotional wellbeing across 10 functional domains, track personal trends, and connect with licensed clinicians.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/assessment"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-xs flex items-center gap-2"
            >
              <span>Start Free Assessment</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/appointments"
              className="px-6 py-3 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-semibold text-sm rounded-lg transition-colors"
            >
              <span>Consult a Doctor</span>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 pt-6 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>100% Confidential & Secure</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>40-Question Dynamic Bank</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>Verified Campus Clinicians</span>
            </span>
          </div>
        </div>
      </section>

      {/* Feature Pillars Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Comprehensive Support Tools
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Designed to assist students through self-reflection, progress tracking, and professional care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold">
                <Brain size={20} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Adaptive Screening Evaluation
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Take a 12-question screening dynamically drawn from our 40-item question bank covering mood, anxiety, stress, sleep, and focus.
              </p>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center font-bold">
                <Users size={20} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Licensed Clinician Sessions
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Schedule confidential appointments with campus psychologists and psychiatrists for direct treatment planning.
              </p>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/70 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Progress & Trend Analytics
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Review your evaluation history over time to observe improvements, identify distress triggers, and measure progress.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            How PsyCareAI Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A simple, structured three-step process for proactive wellness care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mx-auto">
              1
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Complete Screening</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Answer 12 non-repetitive questions selected dynamically across 10 functional wellbeing domains.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mx-auto">
              2
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Review Domain Insights</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Receive your score summary, domain breakdown, and personalized daily self-care recommendations.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mx-auto">
              3
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Connect & Support</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Book a doctor consultation or access campus helpline resources whenever you need extra guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Safety & Emergency Callout */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h2 className="text-xl font-bold">In Need of Immediate Emergency Support?</h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
            If you are experiencing severe crisis or self-harm thoughts, please utilize national student helplines or contact local emergency services immediately.
          </p>
          <div className="pt-2">
            <a
              href="tel:14416"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg transition-colors"
            >
              <PhoneCall size={15} />
              <span>Call Tele-MANAS Helpline (14416)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} PsyCareAI — Student Mental Health Support Platform.</p>
          <div className="flex items-center gap-4">
            <Link to="/assessment" className="hover:underline">Assessment</Link>
            <Link to="/appointments" className="hover:underline">Consultations</Link>
            <Link to="/chat" className="hover:underline">Resources</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;