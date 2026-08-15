import React, { useState, useEffect } from "react";
import StudentLiveExamCard from "../components/StudentLiveExamCard";
// import StudentLiveExamCard from "./StudentLiveExamCard";

// =========================================================
// MOCK DUMMY DATA (भविष्य में इसे API से Fetch किया जाएगा)
// =========================================================
const DUMMY_LIVE_EXAMS = [
  {
    id: "exam-01",
    code: "SSC-CHSL-2025-01",
    category: "SSC CHSL",
    badge: "MOCK TEST",
    center: "Allen Career Institute Kota",
    title: "SSC CHSL 10+2 General Awareness & PYQ Practice Test",
    description:
      "Full-length mock test based on the latest SSC CHSL pattern with real exam difficulty.",
    questions: "25 Qs",
    duration: "60 Mins",
    totalMarks: "50 Marks",
    languages: "Hindi, English (Bilingual)",
    markingScheme: "+1 Correct | -0.33 Negative",
    features: "Live Rank & Percentile",
    isBookmarked: false,
    logo: "",
  },
  {
    id: "exam-02",
    code: "SSC-CGL-2025-01",
    category: "SSC CGL",
    badge: "MOCK TEST",
    center: "Career Power Patna",
    title: "SSC CGL Tier-1 2025 Full Speed Mock Test - 01",
    description:
      "Attempt the latest SSC CGL Tier-1 mock test designed as per the new exam pattern.",
    questions: "25 Qs",
    duration: "60 Mins",
    totalMarks: "50 Marks",
    languages: "English, English (Bilingual)",
    markingScheme: "+1 Correct | -0.33 Negative",
    features: "Live Rank & Percentile",
    isBookmarked: false,
    logo: "",
  },
  {
    id: "exam-03",
    code: "RRB-NTPC-2025-01",
    category: "RRB NTPC",
    badge: "MOCK TEST",
    center: "Mahendras Institute Ranchi",
    title: "RRB NTPC CBT-1 2025 Full Length Mock Test - 01",
    description:
      "Comprehensive full-length mock test for RRB NTPC CBT-1 with exam-level accuracy.",
    questions: "25 Qs",
    duration: "90 Mins",
    totalMarks: "100 Marks",
    languages: "Hindi, English (Bilingual)",
    markingScheme: "+1 Correct | -0.33 Negative",
    features: "Live Rank & Percentile",
    isBookmarked: false,
    logo: "",
  },
];

const StudentLiveExam = () => {
  // State for Exams (Supports Dynamic Cards Array from Backend)
  const [exams, setExams] = useState(DUMMY_LIVE_EXAMS);
  const [loading, setLoading] = useState(false);

  // =========================================================
  // BACKEND DATABASE INTEGRATION (useEffect Placeholder)
  // जब आपको Backend Node.js / Laravel API से डेटा लेना हो, तब इसे इस्तेमाल करें
  // =========================================================
  /*
  useEffect(() => {
    const fetchLiveExamsFromDatabase = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/student/live-exams', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const result = await response.json();
        if (response.ok) {
          setExams(result.data); // Database dynamic cards list
        }
      } catch (error) {
        console.error("Failed to load live exams from database:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLiveExamsFromDatabase();
  }, []);
  */

  // Action Handlers
  const handleAttemptExam = (examId) => {
    console.log(`Starting Live Exam -> ID: ${examId}`);
    // Navigation Logic to Exam Room (e.g. router.push(`/exam/${examId}`))
  };

  const handleBookmarkExam = (examId) => {
    setExams((prev) =>
      prev.map((item) =>
        item.id === examId ? { ...item, isBookmarked: !item.isBookmarked } : item
      )
    );

    /*
    // Backend Bookmark Sync API Call
    fetch(`/api/student/bookmark/${examId}`, { method: 'POST' });
    */
  };

  return (
    <div className="w-full font-['Poppins',sans-serif] p-4 lg:p-8 bg-slate-50 dark:bg-[#0B0F17] min-h-screen space-y-6 transition-colors">
      
      {/* Top Banner Header Section */}
      <div className="bg-white dark:bg-[#121826] border border-slate-200/90 dark:border-[#222D42] rounded-2xl p-6 shadow-2xs">
        <div className="inline-flex items-center px-3 py-1 bg-[#EEF2FF] dark:bg-blue-950/60 text-[#3B82F6] text-[10px] font-extrabold tracking-wider uppercase rounded-full mb-2">
          OFFICIAL EXAMINATION PORTAL
        </div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          Available Live & Practice Examinations
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Select an examination below to view guidelines, select default language, and attempt live.
        </p>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-12 text-xs font-semibold text-slate-400">
          Loading examinations...
        </div>
      ) : (
        /* Responsive Exam Cards Grid (Future-proof: Automatically fits cards as array grows) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <StudentLiveExamCard
              key={exam.id}
              exam={exam}
              onAttempt={handleAttemptExam}
              onBookmark={handleBookmarkExam}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentLiveExam;