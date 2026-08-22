import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldQuestion, HelpCircle, Info } from "lucide-react";

const pageVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const questionVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
};

function Assessment() {
  const { addAssessment } = useContext(AppContext);
  const navigate = useNavigate();

  const questions = [
    {
      id: 1,
      text: "Have you had little interest or pleasure in doing things over the past 2 weeks?",
      category: "Depression"
    },
    {
      id: 2,
      text: "Have you felt down, depressed, or hopeless?",
      category: "Depression"
    },
    {
      id: 3,
      text: "Have you experienced trouble falling or staying asleep, or sleeping too much?",
      category: "Stress"
    },
    {
      id: 4,
      text: "Have you felt tired or had very little energy?",
      category: "Stress"
    },
    {
      id: 5,
      text: "Have you had a poor appetite or experienced overeating?",
      category: "Depression"
    },
    {
      id: 6,
      text: "Have you felt like a failure, or let yourself or your family down?",
      category: "Depression"
    },
    {
      id: 7,
      text: "Have you had trouble concentrating on things, such as reading or watching television?",
      category: "Anxiety"
    },
    {
      id: 8,
      text: "Have you felt nervous, anxious, or on edge?",
      category: "Anxiety"
    },
    {
      id: 9,
      text: "Have you found yourself unable to stop or control worrying?",
      category: "Anxiety"
    },
    {
      id: 10,
      text: "Have you had trouble relaxing, or felt so restless that it's hard to sit still?",
      category: "Panic"
    }
  ];

  const options = [
    { label: "Not at all", value: 0, desc: "Symptom is not present" },
    { label: "Several days", value: 1, desc: "Present on a few scattered days" },
    { label: "More than half the days", value: 2, desc: "Present on most days of the week" },
    { label: "Nearly every day", value: 3, desc: "Present continuously, daily" }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(new Array(questions.length).fill(null));
  const [error, setError] = useState("");

  const handleSelectOption = (val) => {
    setError("");
    const newAnswers = [...answers];
    newAnswers[currentStep] = val;
    setAnswers(newAnswers);

    // Auto-advance with small delay for better visual cue
    if (currentStep < questions.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 250);
    }
  };

  const handleNext = () => {
    if (answers[currentStep] === null) {
      setError("Please select an option before proceeding.");
      return;
    }
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setError("");
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (answers.includes(null)) {
      setError("Please answer all questions before submitting.");
      return;
    }
    addAssessment(answers);
    navigate("/risk-report");
  };

  const progressPercent = Math.round(((currentStep + 1) / questions.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#080B1A] text-slate-800 dark:text-slate-100 theme-transition overflow-x-hidden">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Questionnaire Box */}
          <motion.div 
            className="lg:col-span-9 space-y-8"
            initial="hidden"
            animate="visible"
            variants={pageVariants}
          >
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
              <div className="space-y-1">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  Clinical Assessment
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  10-question evaluation matching GAD-7 & PHQ-9 protocols
                </p>
              </div>

              <div className="bg-indigo-500/10 border border-indigo-200/20 dark:border-indigo-800/30 text-indigo-600 dark:text-indigo-400 px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 shrink-0">
                <ShieldQuestion size={15} />
                <span>Question {currentStep + 1} of {questions.length}</span>
              </div>
            </div>

            {/* Progress Bar container */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-550">
                <span>Progress</span>
                <span>{progressPercent}% Complete</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card Box */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/60 dark:border-white/[0.06] shadow-xl space-y-8 min-h-[380px] flex flex-col justify-between theme-transition relative overflow-hidden">
              
              {/* Animated Question Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={questionVariants}
                  className="space-y-6 text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-200/20 dark:border-indigo-800/30">
                      Category: {questions[currentStep].category}
                    </span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white leading-snug">
                    {questions[currentStep].text}
                  </h2>
                  {error && (
                    <div className="flex items-center gap-2 text-red-500 text-xs font-bold bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 px-4 py-2.5 rounded-xl w-fit">
                      <Info size={14} />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {options.map((opt) => {
                      const isSelected = answers[currentStep] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => handleSelectOption(opt.value)}
                          className={`text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer group ${
                            isSelected
                              ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                              : "bg-slate-50/50 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:border-indigo-300 dark:hover:border-indigo-800/50 text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="font-bold text-sm sm:text-base">{opt.label}</span>
                            {isSelected ? (
                              <CheckCircle2 size={18} className="text-white fill-indigo-800 dark:fill-indigo-950" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-750 group-hover:border-indigo-400" />
                            )}
                          </div>
                          <span className={`text-xs mt-2 font-medium ${
                            isSelected ? "text-indigo-200" : "text-slate-455 text-slate-400 dark:text-slate-500"
                          }`}>
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-6">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition-colors cursor-pointer ${
                    currentStep === 0
                      ? "text-slate-300 dark:text-slate-600 cursor-not-allowed"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                  }`}
                >
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </button>

                {currentStep === questions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer btn-glow"
                  >
                    <span>Submit Assessment</span>
                    <CheckCircle2 size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white/[0.08] dark:hover:bg-white/[0.12] text-white dark:text-slate-200 rounded-2xl font-bold text-sm shadow-md cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Next Question</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>

            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2.5 p-4 bg-slate-50 dark:bg-white/[0.01] border border-slate-100 dark:border-white/[0.04] rounded-2xl max-w-2xl mx-auto">
              <Info size={16} className="text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed text-left font-medium">
                Disclaimer: This questionnaire is clinically simulated for baseline evaluation. It does not constitute medical advice or diagnostic certification. For medical emergencies, immediately contact local emergency lifelines or trigger the rapidly accessible SOS safety button on our portal.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default Assessment;
