import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldQuestion, Info, RefreshCw } from "lucide-react";
import { generateAssessmentSession, calculateAssessmentResult } from "../utils/assessmentEngine";
import { WELLBEING_CATEGORIES } from "../utils/questionBank";

function Assessment() {
  const { addAssessment, assessments } = useContext(AppContext);
  const navigate = useNavigate();

  // Extract recent question IDs to minimize repetition across attempts
  const previousQuestionIds = React.useMemo(() => {
    if (!assessments || assessments.length === 0) return [];
    const latest = assessments[assessments.length - 1];
    return latest.questionIds || [];
  }, [assessments]);

  // Generate dynamic assessment session on mount
  const [session, setSession] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [error, setError] = useState("");

  const initSession = () => {
    const newSession = generateAssessmentSession(12, previousQuestionIds);
    setSession(newSession);
    setAnswers(new Array(newSession.questions.length).fill(null));
    setCurrentStep(0);
    setError("");
  };

  useEffect(() => {
    initSession();
  }, [previousQuestionIds]);

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500 font-medium">
          <RefreshCw size={20} className="animate-spin text-indigo-600" />
          <span>Generating personalized evaluation session...</span>
        </div>
      </div>
    );
  }

  const currentQuestion = session.questions[currentStep];
  const totalQuestions = session.questions.length;
  const categoryInfo = WELLBEING_CATEGORIES[currentQuestion.category] || { label: currentQuestion.category };

  const handleSelectOption = (val) => {
    setError("");
    const updated = [...answers];
    updated[currentStep] = { questionId: currentQuestion.id, value: val };
    setAnswers(updated);

    // Auto advance smoothly
    if (currentStep < totalQuestions - 1) {
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 200);
    }
  };

  const handleNext = () => {
    if (!answers[currentStep]) {
      setError("Please select an option before proceeding.");
      return;
    }
    if (currentStep < totalQuestions - 1) {
      setError("");
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    setError("");
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Validate all questions answered
    const unansweredIndex = answers.findIndex((ans) => !ans);
    if (unansweredIndex !== -1) {
      setCurrentStep(unansweredIndex);
      setError("Please answer all questions before submitting your evaluation.");
      return;
    }

    // Compute detailed result using assessment engine
    const evaluationResult = calculateAssessmentResult(answers, session.questions);

    // Record assessment session payload
    const newAssessmentPayload = {
      id: `as_${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      timestamp: new Date().toISOString(),
      questionIds: session.questions.map((q) => q.id),
      score: evaluationResult.rawScore,
      percentageScore: evaluationResult.percentageScore,
      riskLevel: evaluationResult.riskLevel,
      statusBadgeColor: evaluationResult.statusBadgeColor,
      hasCrisisFlag: evaluationResult.hasCrisisFlag,
      categoryScores: evaluationResult.categoryScores,
      summaryText: evaluationResult.summaryText,
      recommendations: evaluationResult.recommendations,
      responses: answers.map((a) => a.value),
    };

    addAssessment(newAssessmentPayload);
    navigate("/risk-report");
  };

  const progressPercent = Math.round(((currentStep + 1) / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Assessment Container */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Top Bar Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  AI-Supported Mental Health Assessment
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Complete this structured AI-supported mental-health assessment to evaluate your current emotional wellbeing and receive tailored guidance.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={initSession}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Generate a new random question set"
                >
                  <RefreshCw size={13} />
                  <span>Refresh Questions</span>
                </button>
                <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0">
                  <ShieldQuestion size={14} />
                  <span>Question {currentStep + 1} of {totalQuestions}</span>
                </div>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
              <div className="flex justify-between items-center text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Progress</span>
                <span>{progressPercent}% Completed</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 dark:bg-indigo-500 h-full rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Box Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
              
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-slate-700">
                  <span>Domain: {categoryInfo.label}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-snug">
                  {currentQuestion.text}
                </h2>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 text-xs font-medium bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 p-3 rounded-lg">
                  <Info size={15} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {currentQuestion.options.map((opt) => {
                  const isSelected = answers[currentStep]?.value === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelectOption(opt.value)}
                      className={`text-left p-4 rounded-xl border transition-all text-sm flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-600 dark:border-indigo-500 text-indigo-950 dark:text-indigo-100 font-medium shadow-xs"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="font-semibold">{opt.label}</span>
                        {isSelected ? (
                          <CheckCircle2 size={18} className="text-indigo-600 dark:text-indigo-400" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-600" />
                        )}
                      </div>
                      {opt.desc && (
                        <span className={`text-xs mt-1.5 ${isSelected ? "text-indigo-700 dark:text-indigo-300" : "text-slate-500 dark:text-slate-400"}`}>
                          {opt.desc}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-5 mt-6">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentStep === 0
                      ? "text-slate-300 dark:text-slate-700 cursor-not-allowed"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <ArrowLeft size={16} />
                  <span>Previous</span>
                </button>

                {currentStep === totalQuestions - 1 ? (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-sm transition-colors shadow-xs cursor-pointer"
                  >
                    <span>Complete Evaluation</span>
                    <CheckCircle2 size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 rounded-lg font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>

            </div>

            {/* Confidentiality Note */}
            <div className="p-4 bg-slate-100/70 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 rounded-xl text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2.5">
              <Info size={15} className="shrink-0 mt-0.5 text-slate-400" />
              <p>
                <strong>Clinical Note:</strong> This assessment evaluates current wellbeing markers across 10 functional domains. It is intended for screening and personal reflection, not formal clinical diagnosis.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Assessment;
