import React, { useState } from "react";
import {
  User,
  Upload,
  Mail,
  Phone,
  MapPin,
  Save,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";

// =========================================================
// MOCK DATA (भविष्य में API / Database से लोड किया जा सकता है)
// =========================================================
const PRESET_BADGES = ["STU", "PRO", "DEV", "ACE", "TOP", "GEN"];

const EXAM_OPTIONS = [
  "SSC CGL",
  "UPSC CSE",
  "IBPS PO",
  "RRB NTPC",
  "SBI Clerk",
  "CDS / NDA",
];

const StudentSettings = () => {
  // 1. ACTIVE TAB STATE (Profile Information vs Exam Preferences)
  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'exam'

  // 2. FORM STATES
  const [formData, setFormData] = useState({
    fullName: "manish",
    email: "manish@ixen.com", // Read-only field
    mobile: "+91 98765 43210",
    state: "Uttar Pradesh",
    city: "Gorakhpur",
    selectedBadge: "STU",
    avatarUrl: "", // अगर कस्टम इमेज अपलोड की गई हो
    targetExams: ["SSC CGL", "IBPS PO"],
    prepLanguage: "Bilingual (English / Hindi)",
  });

  const [isSaved, setIsSaved] = useState(false);

  // Input Changes Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Exam Selection Toggle
  const handleExamToggle = (exam) => {
    setFormData((prev) => {
      const exists = prev.targetExams.includes(exam);
      return {
        ...prev,
        targetExams: exists
          ? prev.targetExams.filter((item) => item !== exam)
          : [...prev.targetExams, exam],
      };
    });
  };

  // Badge Selection
  const handleBadgeSelect = (badge) => {
    setFormData((prev) => ({ ...prev, selectedBadge: badge }));
  };

  // Custom Avatar Upload Handler (Simulated)
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, avatarUrl: imageUrl }));
    }
  };

  // =========================================================
  // SAVE FORM HANDLER (Backend / Database Integration Logic)
  // =========================================================
  const handleSubmit = (e) => {
    e.preventDefault();

    /*
    // -------------------------------------------------------------
    // FUTURE BACKEND DATABASE API CODE (Uncomment when connecting DB)
    // -------------------------------------------------------------
    const saveProfileToDatabase = async () => {
      try {
        const response = await fetch('/api/student/update-profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(formData)
        });

        const data = await response.json();
        if (response.ok) {
          console.log("Database updated successfully:", data);
        }
      } catch (error) {
        console.error("Database Save Error:", error);
      }
    };
    saveProfileToDatabase();
    // -------------------------------------------------------------
    */

    // Static Feedback Toast
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="w-full font-['Poppins',sans-serif] p-4 lg:p-8 bg-slate-50 dark:bg-[#0F1117] transition-colors duration-200">
      
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
          Profile & Account Settings
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your profile details, photo upload, location, and competitive exam preferences
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white dark:bg-[#151821] border border-slate-200 dark:border-[#222736] rounded-2xl p-4 lg:p-6 shadow-sm">
        
        {/* Navigation Tabs (Profile vs Exam Preferences) */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-100 dark:border-[#222736] pb-4">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 rounded-xl text-xs lg:text-sm font-semibold transition-all ${
              activeTab === "profile"
                ? "bg-[#3B82F6] text-white shadow-md shadow-blue-500/20"
                : "bg-slate-100 dark:bg-[#1A1E29] text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#252B3B]"
            }`}
          >
            Profile Information
          </button>

          <button
            onClick={() => setActiveTab("exam")}
            className={`px-4 py-2 rounded-xl text-xs lg:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === "exam"
                ? "bg-[#3B82F6] text-white shadow-md shadow-blue-500/20"
                : "bg-slate-100 dark:bg-[#1A1E29] text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#252B3B]"
            }`}
          >
            Exam Preferences ({formData.targetExams.length})
          </button>
        </div>

        {/* =========================================================
            TAB 1: PROFILE INFORMATION FORM
           ========================================================= */}
        {activeTab === "profile" && (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Student Profile Photo & Preset Badges */}
            <div className="bg-slate-50 dark:bg-[#1A1E29] border border-slate-200/80 dark:border-[#272D3E] p-5 rounded-2xl space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Student Profile Photo
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Upload your photo (JPG, PNG, WEBP) to display on your admit card and live rank scorecards.
                </p>
              </div>

              {/* Upload & Preview Box */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {/* Photo/Badge Avatar Box */}
                <div className="w-16 h-16 rounded-2xl bg-[#3B82F6] flex items-center justify-center text-white text-xl font-bold uppercase shadow-inner overflow-hidden border-2 border-white dark:border-[#222736]">
                  {formData.avatarUrl ? (
                    <img
                      src={formData.avatarUrl}
                      alt="Student Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    formData.selectedBadge || formData.fullName.substring(0, 2).toUpperCase()
                  )}
                </div>

                {/* File Upload Button */}
                <div>
                  <label className="cursor-pointer bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all inline-flex items-center gap-2 shadow-md shadow-blue-500/20">
                    <Upload className="w-4 h-4" />
                    Upload Photo File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
                    Max file size: 5MB. Recommended resolution: 300x300px.
                  </p>
                </div>
              </div>

              {/* Preset Student Badges */}
              <div className="pt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
                  Or Select Preset Student Badge
                </span>
                <div className="flex flex-wrap gap-2">
                  {PRESET_BADGES.map((badge) => {
                    const isSelected = formData.selectedBadge === badge && !formData.avatarUrl;
                    return (
                      <button
                        type="button"
                        key={badge}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, avatarUrl: "" }));
                          handleBadgeSelect(badge);
                        }}
                        className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all border ${
                          isSelected
                            ? "bg-[#3B82F6] text-white border-[#3B82F6] shadow-sm"
                            : "bg-white dark:bg-[#151821] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#272D3E] hover:border-slate-300"
                        }`}
                      >
                        {badge}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Input Fields Grid (2-Columns Layout) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Full Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full bg-slate-50 dark:bg-[#1A1E29] border border-slate-200 dark:border-[#272D3E] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  />
                </div>
              </div>

              {/* Email Input (Read-only) */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Email Address (Read-only)
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="w-full bg-slate-100 dark:bg-[#171A24] border border-slate-200 dark:border-[#222736] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-500 dark:text-slate-400 cursor-not-allowed"
                  />
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Mobile Number Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="+91 00000 00000"
                    className="w-full bg-slate-50 dark:bg-[#1A1E29] border border-slate-200 dark:border-[#272D3E] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  />
                </div>
              </div>

              {/* State Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  State
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="e.g. Delhi, Uttar Pradesh..."
                    className="w-full bg-slate-50 dark:bg-[#1A1E29] border border-slate-200 dark:border-[#272D3E] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  />
                </div>
              </div>

              {/* City Input */}
              <div className="space-y-1.5 md:col-span-1">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="e.g. New Delhi, Lucknow, Gorakhpur..."
                  className="w-full bg-slate-50 dark:bg-[#1A1E29] border border-slate-200 dark:border-[#272D3E] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                className="bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
              >
                <Save className="w-4 h-4" />
                Save Profile Changes
              </button>

              {/* Success Notification */}
              {isSaved && (
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-medium bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  Profile updated successfully!
                </div>
              )}
            </div>
          </form>
        )}

        {/* =========================================================
            TAB 2: EXAM PREFERENCES FORM
           ========================================================= */}
        {activeTab === "exam" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Target Competitive Exams
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Select your target exams so we can personalize test series on your dashboard.
              </p>
            </div>
            
            {/* Exam Chip Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {EXAM_OPTIONS.map((exam) => {
                const isSelected = formData.targetExams.includes(exam);
                return (
                  <button
                    key={exam}
                    type="button"
                    onClick={() => handleExamToggle(exam)}
                    className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                      isSelected
                        ? "bg-blue-50 dark:bg-blue-950/30 border-[#3B82F6] text-[#3B82F6]"
                        : "bg-slate-50 dark:bg-[#1A1E29] border-slate-200 dark:border-[#272D3E] text-slate-600 dark:text-slate-400 hover:border-slate-300"
                    }`}
                  >
                    <span>{exam}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-[#3B82F6]" />}
                  </button>
                );
              })}
            </div>

            {/* Preparation Medium Language */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Default Test Medium
              </label>
              <select
                name="prepLanguage"
                value={formData.prepLanguage}
                onChange={handleInputChange}
                className="w-full md:w-1/2 bg-slate-50 dark:bg-[#1A1E29] border border-slate-200 dark:border-[#272D3E] rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="Bilingual (English / Hindi)">
                  Bilingual (English / Hindi)
                </option>
                <option value="English Only">English Only</option>
                <option value="Hindi Only">Hindi Only</option>
              </select>
            </div>

            <button
              onClick={handleSubmit}
              className="bg-[#3B82F6] hover:bg-blue-600 text-white text-xs font-semibold px-6 py-3 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20"
            >
              <Sparkles className="w-4 h-4" />
              Save Exam Preferences
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default StudentSettings;


