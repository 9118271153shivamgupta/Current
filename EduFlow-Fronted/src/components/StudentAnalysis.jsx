import React, { useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  FileSearch,
} from "lucide-react";

// =========================================================
// MOCK DUMMY DATA (भविष्य में backend API से आएगा)
// =========================================================
const INITIAL_ANALYSIS_DATA = {
  summary: {
    completedCount: 1,
    pendingCount: 0,
    avgScore: "13.9%",
    questionsPracticed: "3 Qs",
    testsAttempted: "1 Tests",
    pendingPractice: "0 Pending",
  },
  completedTests: [
    {
      id: "test-01",
      category: "RRB NTPC",
      score: "82/100",
      title: "2025 Most Repeated General Science PYQ Speed Test – 02",
      institute: "Pinnacle Coaching Institute",
      accuracy: "88%",
      correct: "22 Qs",
      incorrect: "3 Qs",
      attemptedDate: "12 Aug 2026",
    },
  ],
  pendingTests: [], // अगर कोई टेस्ट पेंडिंग होगा तो कार्ड दिखेगा, वरना "No pending tests" का एम्प्टी स्टेट
};

const StudentAnalysis = ({ onViewSolutions }) => {
  // 1. Tab Selection State ('all' | 'completed' | 'pending')
  const [activeTab, setActiveTab] = useState("all");

  // 2. Data State
  const [analysisData, setAnalysisData] = useState(INITIAL_ANALYSIS_DATA);

  // Filtered lists logic
  const showCompleted = activeTab === "all" || activeTab === "completed";
  const showPending = activeTab === "all" || activeTab === "pending";

  return (
    <div className="w-full bg-[#F8FAFC] dark:bg-[#0B0F17] font-['Poppins',sans-serif] text-slate-800 dark:text-slate-100 p-4 lg:p-8 space-y-6 transition-colors duration-200">
      
      {/* =========================================================
          SECTION 1: TOP HERO BANNER & COMPLETED/PENDING COUNTERS
         ========================================================= */}
      <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/30 to-white dark:from-[#131B2E] dark:via-[#162035] dark:to-[#121826] border border-blue-100/80 dark:border-[#1E293B] rounded-2xl p-6 lg:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Banner Title & Description */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0B2A97] text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs">
              <BarChart3 className="w-3 h-3" />
              Student Result & Performance Analysis
            </div>

            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Test History & Solution Analysis
            </h1>

            <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              Track all completed test scorecards, view step-by-step solutions, and monitor pending tests to complete.
            </p>
          </div>

          {/* Top Right Summary Counter Boxes */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Completed Tests Counter */}
            <div className="bg-white/80 dark:bg-[#1A2234] border border-slate-200/80 dark:border-[#27354F] px-5 py-3 rounded-2xl text-center min-w-[140px] shadow-2xs">
              <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
                COMPLETED TESTS
              </span>
              <div className="text-xl font-black text-[#0B2A97] dark:text-blue-400 mt-0.5">
                {analysisData.summary.completedCount}{" "}
                <span className="text-sm font-bold">Attempted</span>
              </div>
            </div>

            {/* Pending Tests Counter */}
            <div className="bg-white/80 dark:bg-[#1A2234] border border-slate-200/80 dark:border-[#27354F] px-5 py-3 rounded-2xl text-center min-w-[140px] shadow-2xs">
              <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-wider block">
                PENDING TESTS
              </span>
              <div className="text-xl font-black text-amber-700 dark:text-amber-400 mt-0.5">
                {analysisData.summary.pendingCount}{" "}
                <span className="text-sm font-bold">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION 2: 4-CARD METRIC ANALYTICS GRID
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Average Score */}
        <div className="bg-white dark:bg-[#121826] p-5 rounded-2xl border border-slate-200/80 dark:border-[#1E293B] shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block mb-2">
            AVERAGE SCORE
          </span>
          <div className="text-2xl font-black text-[#0B2A97] dark:text-blue-400">
            {analysisData.summary.avgScore}
          </div>
        </div>

        {/* Metric 2: Questions Practiced */}
        <div className="bg-white dark:bg-[#121826] p-5 rounded-2xl border border-slate-200/80 dark:border-[#1E293B] shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block mb-2">
            QUESTIONS PRACTICED
          </span>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {analysisData.summary.questionsPracticed}
          </div>
        </div>

        {/* Metric 3: Tests Attempted */}
        <div className="bg-white dark:bg-[#121826] p-5 rounded-2xl border border-slate-200/80 dark:border-[#1E293B] shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block mb-2">
            TESTS ATTEMPTED
          </span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
            {analysisData.summary.testsAttempted}
          </div>
        </div>

        {/* Metric 4: Pending Practice */}
        <div className="bg-white dark:bg-[#121826] p-5 rounded-2xl border border-slate-200/80 dark:border-[#1E293B] shadow-2xs">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider block mb-2">
            PENDING PRACTICE
          </span>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">
            {analysisData.summary.pendingPractice}
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION 3: FILTER TABS BUTTONS
         ========================================================= */}
      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === "all"
              ? "bg-[#0B2A97] text-white shadow-md shadow-blue-900/15"
              : "bg-white dark:bg-[#121826] text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-[#1E293B] hover:bg-slate-50"
          }`}
        >
          All Tests ({analysisData.completedTests.length + analysisData.pendingTests.length})
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === "completed"
              ? "bg-[#0B2A97] text-white shadow-md shadow-blue-900/15"
              : "bg-white dark:bg-[#121826] text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-[#1E293B] hover:bg-slate-50"
          }`}
        >
          Completed Tests ({analysisData.completedTests.length})
        </button>

        <button
          onClick={() => setActiveTab("pending")}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === "pending"
              ? "bg-[#0B2A97] text-white shadow-md shadow-blue-900/15"
              : "bg-white dark:bg-[#121826] text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-[#1E293B] hover:bg-slate-50"
          }`}
        >
          Pending Tests ({analysisData.pendingTests.length})
        </button>
      </div>

      {/* =========================================================
          SECTION 4: COMPLETED TESTS & SOLUTION SCORECARDS
         ========================================================= */}
      {showCompleted && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>Completed Tests & Solution Scorecards</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {analysisData.completedTests.map((test) => (
              <div
                key={test.id}
                className="bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-[#1E293B] rounded-2xl p-5 space-y-4 shadow-2xs hover:shadow-md transition-all"
              >
                {/* Header: Category Pill & Score Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-[#0B2A97] dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                    {test.category}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/80 dark:border-emerald-800/40">
                    Score: {test.score}
                  </span>
                </div>

                {/* Title & Institute Name */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {test.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {test.institute}
                  </p>
                </div>

                {/* Stats Grid: Accuracy, Correct, Incorrect */}
                <div className="grid grid-cols-3 gap-2 bg-blue-50/40 dark:bg-[#172033] p-3 rounded-xl border border-blue-100/60 dark:border-[#222F47] text-center">
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">ACCURACY</p>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {test.accuracy}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">CORRECT</p>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {test.correct}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase">INCORRECT</p>
                    <p className="text-xs font-bold text-rose-500 mt-0.5">
                      {test.incorrect}
                    </p>
                  </div>
                </div>

                {/* Date & View Solutions Button */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    Attempted on: {test.attemptedDate}
                  </span>
                  <button
                    onClick={() => onViewSolutions && onViewSolutions(test.id)}
                    className="bg-[#0B2A97] hover:bg-blue-900 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-2 shadow-xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View Solutions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================
          SECTION 5: PENDING TESTS TO ATTEMPT
         ========================================================= */}
      {showPending && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-base">
            <Clock className="w-5 h-5 text-amber-500" />
            <span>Pending Tests To Attempt</span>
          </div>

          {/* Empty State Box (जब कोई पेंडिंग टेस्ट न हो) */}
          {analysisData.pendingTests.length === 0 ? (
            <div className="bg-white/80 dark:bg-[#121826] border border-dashed border-slate-300 dark:border-[#222D42] rounded-2xl p-10 text-center space-y-3">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/50 rounded-2xl flex items-center justify-center mx-auto text-[#0B2A97] dark:text-blue-400">
                <Clock className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                No pending tests
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                You have completed all assigned test papers for your enrolled courses.
              </p>
            </div>
          ) : (
            /* Pending Tests List Grid (अगर फ्यूचर में डेटा आएगा) */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Dynamic pending cards here */}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default StudentAnalysis;