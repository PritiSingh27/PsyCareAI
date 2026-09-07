import { QUESTION_BANK, WELLBEING_CATEGORIES } from "./questionBank.js";

/**
 * Dynamically generates a balanced assessment session.
 * @param {number} targetCount - Number of questions to include (default 12)
 * @param {string[]} previousQuestionIds - Array of question IDs from previous attempts to avoid repetitive items
 */
export function generateAssessmentSession(targetCount = 12, previousQuestionIds = []) {
  const categories = Object.keys(WELLBEING_CATEGORIES);
  const selectedQuestions = [];
  const selectedIds = new Set();

  // Step 1: Ensure at least one question from each category if targetCount >= categories.length
  categories.forEach((catKey) => {
    const categoryQuestions = QUESTION_BANK.filter(
      (q) => q.category === catKey && !selectedIds.has(q.id)
    );

    // Prefer questions not present in previousQuestionIds
    const freshQuestions = categoryQuestions.filter((q) => !previousQuestionIds.includes(q.id));
    const pool = freshQuestions.length > 0 ? freshQuestions : categoryQuestions;

    if (pool.length > 0) {
      const randomIndex = Math.floor(Math.random() * pool.length);
      const chosen = pool[randomIndex];
      selectedQuestions.push(chosen);
      selectedIds.add(chosen.id);
    }
  });

  // Step 2: Fill remaining slots up to targetCount from remaining unselected bank items
  const remainingBank = QUESTION_BANK.filter((q) => !selectedIds.has(q.id));
  
  // Prefer fresh items not in previousQuestionIds
  const freshRemaining = remainingBank.filter((q) => !previousQuestionIds.includes(q.id));
  const fallbackPool = freshRemaining.length > 0 ? freshRemaining : remainingBank;

  // Shuffle pool
  const shuffledFallback = [...fallbackPool].sort(() => Math.random() - 0.5);

  while (selectedQuestions.length < targetCount && shuffledFallback.length > 0) {
    const nextItem = shuffledFallback.pop();
    if (!selectedIds.has(nextItem.id)) {
      selectedQuestions.push(nextItem);
      selectedIds.add(nextItem.id);
    }
  }

  // Shuffle final question list order
  const finalSequence = selectedQuestions.sort(() => Math.random() - 0.5);

  const categoriesRepresented = Array.from(new Set(finalSequence.map((q) => q.category)));

  return {
    sessionId: `session_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    generatedAt: new Date().toISOString(),
    questionCount: finalSequence.length,
    categoriesCovered: categoriesRepresented,
    questions: finalSequence,
  };
}

/**
 * Calculates raw, weighted, and category-wise assessment scores.
 * @param {Array<{questionId: string, value: number}>} userAnswers 
 * @param {Array<Object>} sessionQuestions 
 */
export function calculateAssessmentResult(userAnswers, sessionQuestions) {
  let rawScore = 0;
  let maxPossibleRawScore = 0;
  let weightedScore = 0;
  let maxPossibleWeightedScore = 0;
  let hasCrisisFlag = false;

  const categoryScores = {};

  // Initialize category trackers
  sessionQuestions.forEach((q) => {
    if (!categoryScores[q.category]) {
      categoryScores[q.category] = {
        categoryKey: q.category,
        label: WELLBEING_CATEGORIES[q.category]?.label || q.category,
        earned: 0,
        maxPossible: 0,
        percentage: 0,
      };
    }
  });

  // Process answers
  userAnswers.forEach((ans) => {
    const question = sessionQuestions.find((q) => q.id === ans.questionId);
    if (!question) return;

    const val = Number(ans.value) || 0;
    const maxVal = Math.max(...question.options.map((o) => o.value));
    const weight = question.weight || 1.0;

    rawScore += val;
    maxPossibleRawScore += maxVal;

    weightedScore += val * weight;
    maxPossibleWeightedScore += maxVal * weight;

    // Check crisis indicator
    if (question.id === "emotional_wellness_03" && val > 0) {
      hasCrisisFlag = true;
    }

    // Category tracking
    if (categoryScores[question.category]) {
      categoryScores[question.category].earned += val;
      categoryScores[question.category].maxPossible += maxVal;
    }
  });

  // Finalize category percentages
  Object.keys(categoryScores).forEach((catKey) => {
    const item = categoryScores[catKey];
    item.percentage = item.maxPossible > 0 ? Math.round((item.earned / item.maxPossible) * 100) : 0;
  });

  const percentageScore = maxPossibleWeightedScore > 0
    ? Math.round((weightedScore / maxPossibleWeightedScore) * 100)
    : 0;

  // Severity Level Determination
  let riskLevel = "Minimal";
  let statusBadgeColor = "text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800";

  if (hasCrisisFlag) {
    riskLevel = "Crisis / Immediate Attention Required";
    statusBadgeColor = "text-rose-700 bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800";
  } else if (percentageScore >= 65) {
    riskLevel = "Elevated";
    statusBadgeColor = "text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800";
  } else if (percentageScore >= 40) {
    riskLevel = "Moderate";
    statusBadgeColor = "text-indigo-700 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800";
  } else if (percentageScore >= 20) {
    riskLevel = "Mild";
    statusBadgeColor = "text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800";
  }

  // Find top elevated category
  const sortedCategories = Object.values(categoryScores).sort((a, b) => b.percentage - a.percentage);
  const highestCategory = sortedCategories[0];

  // Plain-Language Screening Summaries
  let summaryText = "";
  let recommendations = [];

  if (hasCrisisFlag) {
    summaryText = "Your responses indicate urgent emotional distress or self-harm concerns. Screening guidelines recommend immediate connection with a professional crisis counsellor or emergency support.";
    recommendations = [
      "Reach out immediately to local mental health crisis hotlines.",
      "Connect with a trusted loved one or healthcare professional.",
      "Utilize the 24/7 SOS helpline directory in your student portal.",
    ];
  } else if (percentageScore >= 65) {
    summaryText = `Your responses suggest elevated levels of emotional strain, primarily reflected in ${highestCategory?.label || "daily stress"}. Proactive self-care and professional guidance are recommended.`;
    recommendations = [
      "Schedule a consultation with a campus wellness counsellor.",
      "Establish structured daily work-rest boundaries to mitigate burnout.",
      "Incorporate guided relaxation and stress reduction practices.",
    ];
  } else if (percentageScore >= 40) {
    summaryText = `Your evaluation indicates moderate wellness indicators with mild stress noticeable in ${highestCategory?.label || "routine areas"}. Regular monitoring and healthy coping habits will support recovery.`;
    recommendations = [
      "Maintain consistent sleep hygiene and daily physical activity.",
      "Take structured short breaks during study or work sessions.",
      "Track your mood daily to observe recurring triggers.",
    ];
  } else if (percentageScore >= 20) {
    summaryText = "Your evaluation suggests mild emotional fluctuations within a manageable range. Continuing current wellness routines will help preserve stability.";
    recommendations = [
      "Continue balanced routine habits, hydration, and exercise.",
      "Practice periodic self-check-ins and mindfulness.",
    ];
  } else {
    summaryText = "Your responses indicate strong overall emotional wellbeing and low stress indicators at this time.";
    recommendations = [
      "Keep maintaining your positive routines and healthy social connections.",
      "Re-assess periodically to keep track of your wellbeing trend.",
    ];
  }

  return {
    rawScore,
    maxPossibleRawScore,
    percentageScore,
    riskLevel,
    statusBadgeColor,
    hasCrisisFlag,
    categoryScores,
    highestCategory: highestCategory ? highestCategory.label : "General",
    summaryText,
    recommendations,
    completedAt: new Date().toISOString(),
  };
}
