import React, { useState, useEffect } from "react";
import {
  FileText,
  Sliders,
  CheckCircle2,
  Medal,
  BookOpen,
  Clock,
  Building2,
  Globe,
  Award,
  Plus,
  ArrowRight,
} from "lucide-react";

// =========================================================
// 1. BACKEND / API DATA DUMMY STRUCTURE
// भविष्य में इन JavaScript objects और arrays को backend API endpoints 
// (जैसे: GET /api/student/profile, GET /api/test-series) से बदलें।
// =========================================================

// स्टूडेंट प्रोफाइल और एनालिटिक्स डेटा (Backend Model)
const INITIAL_STUDENT_DATA = {
  name: "manish",
  portalName: "IXEN ENTERPRISE LEARNING PORTAL",
  stats: {
    testsCompleted: { value: 12, subtext: "+3 this week" },
    avgScore: { value: "78.5%", subtext: "Top 10% Rank" },
    questionsPracticed: { value: 350, subtext: "94% Accuracy" },
    studyHours: { value: "24.5 hrs", subtext: "Active Streak" },
  },
};

// कोचिंग सेंटर फ़िल्टर लिस्ट (Backend Model)
const INITIAL_FILTERS = [
  { id: "all", name: "All Centers", count: 1 },
  { id: "patna", name: "Career Power Patna", count: 1 },
];

// मॉक टेस्ट सीरीज लिस्ट (Backend Model)
const INITIAL_TEST_SERIES = [
  {
    id: "SSC-CGL-2025-01",
    category: "SSC",
    examType: "SSC CGL",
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
  },
];

const StudentDashboard = ({
  // =========================================================
  // 2. PROPS FOR HANDLERS / ROUTING / API ACTIONS
  // पेरेंट कॉम्पोनेंट या React Router/Axios से इन फंक्शंस को पास करें
  // =========================================================
  onEditTarget = () => console.log("API Action: Edit Target Clicked"),
  onExploreTestSeries = () => console.log("API Action: Explore Test Series Clicked"),
  onViewAllTests = () => console.log("API Action: View All Tests Clicked"),
  onAttemptTest = (testId) => console.log(`API Action: Starting Test ID -> ${testId}`),
  onBookmarkTest = (testId) => console.log(`API Action: Toggling Bookmark -> ${testId}`),
}) => {
  // =========================================================
  // 3. REACT STATES FOR UI & DATA MANAGEMENT
  // =========================================================
  const [studentData, setStudentData] = useState(INITIAL_STUDENT_DATA);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [selectedFilter, setSelectedFilter] = useState("All Centers");
  const [testSeriesList, setTestSeriesList] = useState(INITIAL_TEST_SERIES);
  const [loading, setLoading] = useState(false);

  // =========================================================
  // 4. API FETCHING PLACEHOLDER (useEffect Hook)
  // जब आपको असली backend से data fetch करना हो, तब इस hook को अनकमेंट करें।
  // =========================================================
  /*
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // const response = await axios.get('/api/student/dashboard');
        // setStudentData(response.data.student);
        // setFilters(response.data.filters);
        // setTestSeriesList(response.data.testSeries);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);
  */

  // =========================================================
  // 5. HELPER / HANDLER FUNCTIONS
  // =========================================================

  // कोचिंग सेंटर के आधार पर टेस्ट फ़िल्टर करने का लॉजिक
  const filteredTestSeries = testSeriesList.filter((test) => {
    if (selectedFilter === "All Centers") return true;
    return test.center === selectedFilter;
  });

  // टेस्ट को बुकमार्क / सेव करने का लॉजिक
  const handleBookmarkToggle = (id) => {
    setTestSeriesList((prev) =>
      prev.map((test) =>
        test.id === id ? { ...test, isBookmarked: !test.isBookmarked } : test
      )
    );
    // Backend API trigger
    if (onBookmarkTest) onBookmarkTest(id);
  };

  if (loading) {
    return (
      <div className="w-full h-64 flex items-center justify-center font-['Poppins',sans-serif]">
        <p className="text-slate-500 text-sm">Loading Dashboard Data...</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#F8FAFC] font-['Poppins',sans-serif] text-slate-800 p-4 lg:p-8 space-y-6">
      
      {/* =========================================================
          SECTION 1: HERO BANNER (WELCOME & TARGETS)
         ========================================================= */}
      <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-white border border-blue-100 rounded-2xl p-6 lg:p-8 relative overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
          
          {/* Welcome Text Section */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0B2A97] text-white text-[10px] font-semibold uppercase tracking-wider rounded-full mb-3 shadow-sm">
              <Building2 className="w-3 h-3" />
              {/* BACKEND BINDING: Student Portal Name */}
              {studentData.portalName}
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
              {/* BACKEND BINDING: Student Name */}
              Welcome back, {studentData.name}
            </h1>

            <p className="text-slate-600 text-xs lg:text-sm leading-relaxed max-w-xl">
              Ready for today's live examination session? Attempt mock test
              series from top Coaching Centers, review step-by-step solutions,
              and track your national rank.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={onEditTarget}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:border-slate-300 flex items-center gap-2"
            >
              <Sliders className="w-3.5 h-3.5 text-slate-500" />
              Edit Exam Target
            </button>
            <button
              onClick={onExploreTestSeries}
              className="bg-[#0B2A97] hover:bg-blue-900 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-blue-900/20 flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              Explore Test Series
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
          SECTION 2: STATS ANALYTICS GRID
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Tests Completed */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              TESTS COMPLETED
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          {/* BACKEND BINDING: Total Completed Tests */}
          <div className="text-2xl font-bold text-slate-900 mb-1">
            {studentData.stats.testsCompleted.value}
          </div>
          <p className="text-[11px] text-emerald-600 font-medium">
            {studentData.stats.testsCompleted.subtext}
          </p>
        </div>

        {/* Card 2: Average Score */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              AVG SCORE
            </span>
            <Medal className="w-4 h-4 text-blue-600" />
          </div>
          {/* BACKEND BINDING: Student Average Score */}
          <div className="text-2xl font-bold text-slate-900 mb-1">
            {studentData.stats.avgScore.value}
          </div>
          <p className="text-[11px] text-blue-600 font-medium">
            {studentData.stats.avgScore.subtext}
          </p>
        </div>

        {/* Card 3: Questions Practiced */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              QUESTIONS PRACTICED
            </span>
            <BookOpen className="w-4 h-4 text-indigo-600" />
          </div>
          {/* BACKEND BINDING: Questions Practiced Count */}
          <div className="text-2xl font-bold text-slate-900 mb-1">
            {studentData.stats.questionsPracticed.value}
          </div>
          <p className="text-[11px] text-emerald-600 font-medium">
            {studentData.stats.questionsPracticed.subtext}
          </p>
        </div>

        {/* Card 4: Study Hours */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-slate-500 mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              STUDY HOURS
            </span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          {/* BACKEND BINDING: Total Study Hours */}
          <div className="text-2xl font-bold text-amber-600 mb-1">
            {studentData.stats.studyHours.value}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            {studentData.stats.studyHours.subtext}
          </p>
        </div>
      </div>

      {/* =========================================================
          SECTION 3: FILTER BAR BY COACHING CENTER
         ========================================================= */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mr-2">
            <Building2 className="w-4 h-4 text-slate-500" />
            Filter Test Series by Coaching Center
          </div>

          {/* BACKEND BINDING: Dynamic Filter Buttons Mapping */}
          {filters.map((filter) => {
            const isSelected = selectedFilter === filter.name;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.name)}
                className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all ${
                  isSelected
                    ? "bg-[#0B2A97] text-white shadow-md shadow-blue-900/10"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/60"
                }`}
              >
                {filter.name} ({filter.count})
              </button>
            );
          })}
        </div>

        {/* Count Counter Indicator */}
        <span className="text-xs text-slate-500">
          Showing {filteredTestSeries.length} of {testSeriesList.length} tests
        </span>
      </div>

      {/* =========================================================
          SECTION 4: RECOMMENDED MOCK TEST SERIES CARDS
         ========================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Recommended Mock Test Series
            </h3>
            <p className="text-xs text-slate-500">
              Curated bilingual exam series based on your target exams and
              Coaching Centers
            </p>
          </div>
          <button
            onClick={onViewAllTests}
            className="text-xs font-semibold text-[#0B2A97] hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* BACKEND BINDING: Render List of Test Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTestSeries.map((test) => (
            <div
              key={test.id}
              className="bg-blue-50/40 rounded-2xl border border-blue-100 p-5 space-y-4 hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Card Header & Badges */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs">
                      {test.category}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-[#0B2A97]">
                        {test.examType}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60 mt-1">
                        <Building2 className="w-3 h-3" />
                        {test.center}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                    {test.badge}
                  </span>
                </div>

                {/* Title and Code */}
                <div>
                  <span className="text-[10px] font-medium text-slate-400">
                    Code: {test.id}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 mt-0.5">
                    {test.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    {test.description}
                  </p>
                </div>

                {/* Test Metric Highlights */}
                <div className="grid grid-cols-3 gap-2 bg-white/80 p-2.5 rounded-xl border border-blue-100/60 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-medium">
                      QUESTIONS
                    </p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {test.questions}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-medium">
                      DURATION
                    </p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {test.duration}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-medium">
                      TOTAL MARKS
                    </p>
                    <p className="text-xs font-bold text-blue-700 mt-0.5">
                      {test.totalMarks}
                    </p>
                  </div>
                </div>

                {/* Meta Details List */}
                <div className="space-y-1.5 text-[11px] text-slate-600 pt-1">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                    <span>Center: {test.center}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                    <span>Language: {test.languages}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                    <span>Negative Marking: {test.markingScheme}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-blue-800 shrink-0" />
                    <span>{test.features}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => onAttemptTest && onAttemptTest(test.id)}
                  className="flex-1 bg-[#0B2A97] hover:bg-blue-900 text-white text-xs font-semibold py-2.5 rounded-xl transition-all shadow-md shadow-blue-900/10 flex items-center justify-center gap-2"
                >
                  Attempt Test Series <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleBookmarkToggle(test.id)}
                  className={`p-2.5 bg-white border rounded-xl transition-colors ${
                    test.isBookmarked
                      ? "border-blue-600 text-blue-600 bg-blue-50"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                  title="Bookmark Test"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;