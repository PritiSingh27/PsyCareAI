import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import Navbar from "../components/Navbar";
import { 
  BrainCircuit, Smile, Bot, Users, ShieldCheck, Activity, Heart, 
  ChevronRight, Star, PhoneCall, CalendarDays, FileText, ArrowRight,
  Sparkles, TrendingUp, MessageSquare, Zap
} from "lucide-react";

/* ── Animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

/* ── Animated Section Wrapper ── */
function AnimatedSection({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Counter Animation ── */
function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    if (!isInView) return;
    const num = parseInt(value.replace(/[^0-9]/g, ""), 10);
    if (isNaN(num)) { setCount(value); return; }
    const duration = 1500;
    const steps = 40;
    const increment = num / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);
  
  return <span ref={ref}>{typeof count === "number" ? count.toLocaleString() : count}{suffix}</span>;
}

function Home() {
  const features = [
    {
      icon: <BrainCircuit size={32} />,
      title: "AI Mental Health Assessment",
      desc: "Complete our clinically-validated 10-question assessment and receive AI-powered risk predictions instantly.",
      iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20",
      iconColor: "text-indigo-500"
    },
    {
      icon: <Smile size={32} />,
      title: "Mood Tracker",
      desc: "Log daily emotional states with emojis. Track patterns and trends through rich weekly analytics.",
      iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
      iconColor: "text-amber-500"
    },
    {
      icon: <Bot size={32} />,
      title: "AI Chatbot Support",
      desc: "Talk to your empathetic PsyCare AI agent 24/7 for coping mechanisms and conversational comfort.",
      iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
      iconColor: "text-blue-500"
    },
    {
      icon: <Users size={32} />,
      title: "Doctor Consultation",
      desc: "Connect with top clinical psychologists and psychiatrists for direct professional care.",
      iconBg: "bg-purple-500/10 dark:bg-purple-500/20",
      iconColor: "text-purple-500"
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Risk Prediction Analysis",
      desc: "Understand specific symptom probabilities for Anxiety, Depression, Stress, and Panic disorders.",
      iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
      iconColor: "text-emerald-500"
    },
    {
      icon: <FileText size={32} />,
      title: "Reports & History",
      desc: "Download secure PDF logs of your mood history and AI scores to share with healthcare providers.",
      iconBg: "bg-pink-500/10 dark:bg-pink-500/20",
      iconColor: "text-pink-500"
    }
  ];

  const doctors = [
    {
      name: "Dr. Sarah Jenkins",
      spec: "Clinical Psychologist",
      exp: "8 years",
      rating: 4.9,
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Dr. Arvinder Singh",
      spec: "Psychiatrist",
      exp: "12 years",
      rating: 4.8,
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Dr. Meera Alok",
      spec: "Therapist & Counselor",
      exp: "6 years",
      rating: 4.7,
      avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const testimonials = [
    {
      name: "Rohan M.",
      role: "Software Developer",
      quote: "PsyCare's AI assessment was spot on. The mood tracker helped me identify stress triggers, and scheduling with Dr. Singh was incredibly easy.",
      rating: 5
    },
    {
      name: "Aisha K.",
      role: "Student",
      quote: "The AI chatbot has been my go-to during exams. The grounding exercises are quick, practical, and highly effective.",
      rating: 5
    },
    {
      name: "David L.",
      role: "Product Manager",
      quote: "Having my risk logs exported as PDF allowed my therapist to skip weeks of intake questions. A premium modern healthcare product.",
      rating: 5
    }
  ];

  const stats = [
    { value: "5000", suffix: "+", label: "Active Users", icon: <Users size={24} />, color: "text-indigo-400" },
    { value: "100", suffix: "+", label: "Verified Doctors", icon: <ShieldCheck size={24} />, color: "text-purple-400" },
    { value: "95", suffix: "%", label: "Prediction Accuracy", icon: <TrendingUp size={24} />, color: "text-blue-400" },
    { value: "24", suffix: "/7", label: "AI Support", icon: <Zap size={24} />, color: "text-emerald-400" }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#080B1A] min-h-screen selection:bg-indigo-500/20 selection:text-inherit theme-transition overflow-x-hidden">
      <Navbar />

      {/* ═══════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-[120px] pb-[120px]">
        {/* Background Effects */}
        <div className="absolute inset-0 gradient-mesh bg-noise" />
        
        {/* Floating Blur Blobs */}
        <div className="absolute top-20 -left-32 w-[500px] h-[500px] bg-indigo-500/20 dark:bg-indigo-500/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-20 -right-32 w-[400px] h-[400px] bg-purple-500/15 dark:bg-purple-500/10 rounded-full blur-[120px] animate-blob" style={{ animationDelay: "4s" }} />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left — Text Content */}
            <motion.div 
              className="lg:col-span-7 space-y-8 text-center lg:text-left"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Badge */}
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 px-5 py-2.5 rounded-full font-semibold text-[14px] border border-indigo-200/30 dark:border-indigo-500/15">
                  <Activity size={14} className="animate-pulse" />
                  AI-Powered Mental Health Care
                </span>
              </motion.div>
              
              {/* Heading — 72px */}
              <motion.h1 
                variants={fadeUp}
                className="text-[40px] sm:text-[56px] lg:text-[72px] font-black leading-[1.05] tracking-tight text-slate-900 dark:text-white"
              >
                AI-Powered
                <br />
                Mental Health
                <br />
                <span className="gradient-text">Assessment Platform</span>
              </motion.h1>
              
              {/* Subheading — 22px */}
              <motion.p 
                variants={fadeUp}
                className="text-lg sm:text-xl lg:text-[22px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal"
              >
                Understand your emotions. Assess your mental health dynamically. Connect with certified experts. Get personalized, AI-driven wellness insights.
              </motion.p>
              
              {/* CTA Buttons */}
              <motion.div 
                variants={fadeUp}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4"
              >
                <Link
                  to="/assessment"
                  className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-semibold text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/45 hover:scale-[1.02] active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2 btn-glow cursor-pointer"
                >
                  <Sparkles size={18} />
                  <span>Start Assessment</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  to="/appointments"
                  className="px-8 py-4 bg-white dark:bg-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-white/[0.08] rounded-2xl font-semibold text-base hover:scale-[1.02] active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarDays size={18} className="text-slate-500 dark:text-slate-400" />
                  <span>Book Appointment</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right — Floating Dashboard Preview */}
            <motion.div 
              className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-blue-500/20 dark:from-indigo-500/15 dark:via-purple-500/10 dark:to-blue-500/15 rounded-full blur-[80px] animate-pulse-slow" />

              {/* Main Dashboard Card */}
              <div className="relative w-full max-w-sm space-y-4 animate-float-slow">
                
                {/* AI Diagnostics Card */}
                <div className="premium-card rounded-[24px] p-8 shadow-2xl backdrop-blur-xl border border-white/60 dark:border-white/[0.08]">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                        <BrainCircuit className="text-white" size={20} />
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-slate-800 dark:text-white text-sm">PsyCare AI</h3>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Diagnostics Engine</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-500/10 py-1.5 px-3 rounded-full">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      Live
                    </span>
                  </div>

                  <div className="space-y-4 text-sm">
                    {[
                      { label: "Anxiety", pct: 78, color: "bg-indigo-500", textColor: "text-indigo-500 dark:text-indigo-400" },
                      { label: "Depression", pct: 65, color: "bg-purple-500", textColor: "text-purple-500 dark:text-purple-400" },
                      { label: "Stress Level", pct: 82, color: "bg-blue-500", textColor: "text-blue-500 dark:text-blue-400" }
                    ].map(({ label, pct, color, textColor }) => (
                      <div key={label}>
                        <div className="flex justify-between mb-1.5">
                          <span className="font-semibold text-slate-600 dark:text-slate-300 text-xs">{label}</span>
                          <span className={`font-bold text-xs ${textColor}`}>{pct}%</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-white/[0.06] rounded-full h-2">
                          <motion.div 
                            className={`${color} h-2 rounded-full`}
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Mood Card */}
                <motion.div 
                  className="absolute -bottom-4 -left-8 premium-card rounded-2xl p-5 shadow-xl backdrop-blur-xl border border-white/70 dark:border-white/[0.08] flex gap-3 items-center"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                    <Heart size={18} className="fill-amber-500" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase">AI Insight</p>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">Mood Logs Sync</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATISTICS
          ═══════════════════════════════════════════ */}
      <section className="relative py-[120px] overflow-hidden">
        <div className="absolute inset-0 bg-[#060918]" />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 via-transparent to-purple-900/20" />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                className="relative group"
              >
                <div className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-[24px] p-8 text-center hover:bg-white/[0.08] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1">
                  <div className={`mx-auto mb-4 ${stat.color}`}>{stat.icon}</div>
                  <h2 className="text-4xl lg:text-5xl font-black text-white mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </h2>
                  <p className="text-[14px] text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES
          ═══════════════════════════════════════════ */}
      <section id="features" className="relative py-[120px]">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 dark:bg-indigo-500/8 rounded-full blur-[120px]" />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 px-4 py-2 rounded-full text-[14px] font-semibold border border-indigo-200/30 dark:border-indigo-500/15">
              <Sparkles size={14} />
              Platform Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Clinical-Grade AI Diagnostics
            </h2>
            <p className="text-[18px] text-slate-500 dark:text-slate-400 font-normal leading-relaxed max-w-xl mx-auto">
              Advanced toolsets engineered to provide clinical-grade emotional triaging, analysis, and expert guidance.
            </p>
          </AnimatedSection>

          {/* 64px Spacing before cards */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {features.map((feat, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="premium-card rounded-[24px] p-8 text-left group cursor-pointer border border-slate-200/60 dark:border-white/[0.08]"
              >
                <div className={`p-3.5 ${feat.iconBg} rounded-2xl w-fit mb-6 ${feat.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                  {feat.icon}
                </div>
                <h3 className="font-bold text-slate-800 dark:text-white text-2xl mb-3 leading-snug">
                  {feat.title}
                </h3>
                <p className="text-[16px] text-slate-500 dark:text-slate-400 leading-relaxed font-normal mb-6">
                  {feat.desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-bold text-sm group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ArrowRight size={14} />
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT
          ═══════════════════════════════════════════ */}
      <section id="about" className="relative py-[120px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 dark:from-[#0a0d1f] dark:via-[#080B1A] dark:to-[#0d0a1f]" />
        <div className="absolute inset-0 bg-noise opacity-50" />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-16 items-center">
          
          <AnimatedSection className="lg:col-span-6 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight">
              Clinical Science & AI
            </h2>
            <p className="text-[18px] text-slate-300 dark:text-slate-400 leading-relaxed font-normal">
              PsyCare AI democratizes mental health triaging through standard diagnostic questionnaires, sentiment algorithms, and mood tracking. We enable users to generate self-awareness report summaries.
            </p>
            <p className="text-[18px] text-slate-300 dark:text-slate-400 leading-relaxed font-normal">
              In cases of medium-to-high risk, our system coordinates doctor scheduling and sends diagnostic insights directly to experts, optimizing treatment from day one.
            </p>

            <div className="flex items-center gap-5 pt-4">
              <div className="flex -space-x-3">
                {doctors.map((doc, i) => (
                  <img key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" src={doc.avatar} alt={doc.name} />
                ))}
              </div>
              <p className="text-[14px] font-semibold text-slate-400">Trusted by 100+ medical consultants</p>
            </div>
          </AnimatedSection>

          <AnimatedSection className="lg:col-span-6 flex justify-center" delay={0.2}>
            <div className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm p-8 rounded-[24px] max-w-sm w-full space-y-5 text-left">
              <h4 className="font-bold text-indigo-400 uppercase tracking-[0.2em] text-xs">Our Core Values</h4>
              <ul className="space-y-4 text-slate-300 text-[15px] font-normal">
                {[
                  "HIPAA-Compliant Encrypted Logs",
                  "Clinical PHQ-9 & GAD-7 Protocols",
                  "Emergency Rapid SOS Dials",
                  "Verified Clinical Specialists Sync"
                ].map((val, i) => (
                  <li key={i} className="flex gap-3">
                    <ShieldCheck className="text-indigo-400 shrink-0 mt-0.5" size={18} />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          DOCTORS
          ═══════════════════════════════════════════ */}
      <section id="doctors" className="relative py-[120px]">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 dark:bg-purple-500/8 rounded-full blur-[120px]" />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 bg-purple-500/10 dark:bg-purple-500/15 text-purple-600 dark:text-purple-300 px-4 py-2 rounded-full text-[14px] font-semibold border border-purple-200/30 dark:border-purple-500/15">
              <Users size={14} />
              Telehealth
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Certified Specialists
            </h2>
            <p className="text-[18px] text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
              Book telehealth sessions with certified experts who accept PsyCare's diagnostic reports.
            </p>
          </AnimatedSection>

          {/* 64px Spacing before cards */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {doctors.map((doc, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="premium-card rounded-[24px] overflow-hidden flex flex-col border border-slate-200/60 dark:border-white/[0.08]"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 right-4 bg-white/85 dark:bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 dark:text-white shadow-sm flex items-center gap-1.5">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    {doc.rating}
                  </div>
                </div>
                
                <div className="p-8 space-y-3 text-left flex-1">
                  <h3 className="font-bold text-slate-800 dark:text-white text-2xl">{doc.name}</h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-bold text-[14px] uppercase tracking-wider">{doc.spec}</p>
                  <p className="text-slate-400 dark:text-slate-500 font-semibold text-xs uppercase tracking-wide">Exp: {doc.exp}</p>
                </div>

                <div className="px-8 pb-8">
                  <Link
                    to="/appointments"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all btn-glow cursor-pointer"
                  >
                    <CalendarDays size={16} />
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════════ */}
      <section className="relative py-[120px] overflow-hidden">
        <div className="absolute inset-0 bg-[#060918] border-y border-white/[0.04]" />
        
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight">
              Community Testimonials
            </h2>
            <p className="text-[18px] text-slate-400 font-normal leading-relaxed">
              Real stories of recovery, stress management, and improved well-being.
            </p>
          </AnimatedSection>

          {/* 64px Spacing before cards */}
          <motion.div 
            className="grid md:grid-cols-3 gap-8 text-left mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {testimonials.map((test, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="premium-card rounded-[24px] p-8 flex flex-col justify-between border border-white/[0.08] bg-white/[0.02]"
              >
                <div className="space-y-6">
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-[16px] text-slate-300 italic leading-relaxed font-normal">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/[0.06] pt-6">
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 text-[14px]">
                    {test.name[0]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-[16px]">{test.name}</h4>
                    <p className="text-[14px] text-slate-500 font-semibold">{test.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════ */}
      <section id="contact" className="relative py-[120px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto">
          <AnimatedSection>
            {/* Large floating container - p-20 (80px), rounded-32px */}
            <div className="relative premium-card rounded-[32px] p-16 md:p-20 text-center overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border border-indigo-200/20 dark:border-white/[0.08] shadow-2xl">
              {/* Glow */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[100px]" />
              
              <div className="relative space-y-6 z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-tight">
                  Transform Your Mental Wellness
                </h2>
                <p className="text-[18px] text-slate-300 font-normal max-w-md mx-auto leading-relaxed">
                  Join thousands who've taken control of their mental health with AI-powered insights.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                  <Link
                    to="/register"
                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-bold text-sm shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] transition-all btn-glow cursor-pointer"
                  >
                    Get Started Free
                  </Link>
                  <a
                    href="mailto:support@psycare.com"
                    className="px-8 py-4 bg-white dark:bg-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-white/[0.08] rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
                  >
                    <PhoneCall size={16} />
                    <span>Contact Us</span>
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════ */}
      {/* 140px Spacing from CTA */}
      <footer className="relative bg-[#040612] text-slate-400 border-t border-white/[0.04] mt-[140px]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
            
            {/* Brand + Newsletter */}
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center">
                  <BrainCircuit className="text-white" size={20} />
                </div>
                <span className="text-white font-extrabold text-lg tracking-tight">PsyCare AI</span>
              </div>
              <p className="text-[16px] text-slate-400 leading-relaxed max-w-sm font-normal">
                AI-powered mental health assessment platform helping thousands understand their emotional well-being.
              </p>
              
              {/* Newsletter */}
              <div className="flex gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-slate-300 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/30 focus:ring-2 focus:ring-indigo-500/25 transition font-semibold"
                />
                <button className="px-5 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-colors cursor-pointer">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Links Columns with 48px gap (gap-12) */}
            <div className="md:col-span-7 grid grid-cols-3 gap-12 text-left">
              <div>
                <h5 className="text-white font-bold text-sm mb-4">Product</h5>
                <ul className="space-y-3 text-sm">
                  <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                  <li><Link to="/assessment" className="hover:text-white transition-colors">Assessment</Link></li>
                  <li><Link to="/appointments" className="hover:text-white transition-colors">Doctors</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold text-sm mb-4">Company</h5>
                <ul className="space-y-3 text-sm">
                  <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold text-sm mb-4">Support</h5>
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Legal Terms</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 font-normal">
              &copy; {new Date().getFullYear()} PsyCare AI Technologies. All rights reserved. For demo portfolio purposes.
            </p>
            <div className="flex gap-4">
              {["GitHub", "Twitter", "LinkedIn"].map((social) => (
                <a key={social} href="#" className="text-xs text-slate-500 hover:text-white transition-colors font-semibold">{social}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;