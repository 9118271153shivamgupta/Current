import React from "react";
import {
  Building2,
  Globe,
  CheckCircle2,
  Award,
  Plus,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

const StudentLiveExamCard = ({ exam, onAttempt, onBookmark }) => {
  return (
    <div className="bg-[#EEF4FF] dark:bg-[#1A2234] border border-[#DCE7FF] dark:border-[#2A364F] rounded-2xl p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
      <div className="space-y-3.5">
        
        {/* Top Header: Logo, Category Pill, Coaching Center & Badge */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            {/* Institute Logo / Icon */}
            <div className="w-9 h-9 rounded-full bg-red-100 border border-red-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
              {exam.logo ? (
                <img src={exam.logo} alt={exam.category} className="w-full h-full object-cover" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-red-600" />
              )}
            </div>

            <div className="flex flex-col gap-1">
              {/* Exam Tag Pill */}
              <span className="text-[10px] font-bold text-[#1D4ED8] bg-[#DBE8FE] dark:bg-blue-900/40 dark:text-blue-300 px-2 py-0.5 rounded-full w-max uppercase tracking-wider">
                {exam.category}
              </span>

              {/* Coaching Center Pill */}
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#854D0E] bg-[#FEF9C3] dark:bg-amber-950/40 dark:text-amber-300 px-2 py-0.5 rounded-full border border-amber-200/80 dark:border-amber-800/50 w-max">
                <Building2 className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                <span>{exam.center}</span>
              </div>
            </div>
          </div>

          {/* Test Type Badge (MOCK TEST / LIVE TEST) */}
          <span className="text-[10px] font-bold text-[#166534] bg-[#DCFCE7] dark:bg-emerald-950/40 dark:text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-200/60 dark:border-emerald-800/40 shrink-0">
            {exam.badge || "MOCK TEST"}
          </span>
        </div>

        {/* Title and Exam Code */}
        <div>
          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
            Code: {exam.code}
          </span>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug mt-0.5">
            {exam.title}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
            {exam.description}
          </p>
        </div>

        {/* Exam Metrics Box Grid (Questions, Duration, Total Marks) */}
        <div className="grid grid-cols-3 gap-2 bg-white/90 dark:bg-[#121826] p-3 rounded-xl border border-blue-100/80 dark:border-[#222D42] text-center shadow-xs">
          <div>
            <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              QUESTIONS
            </p>
            <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
              {exam.questions}
            </p>
          </div>
          <div>
            <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              DURATION
            </p>
            <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
              {exam.duration}
            </p>
          </div>
          <div>
            <p className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              TOTAL MARKS
            </p>
            <p className="text-xs font-bold text-[#0B2A97] dark:text-blue-400 mt-0.5">
              {exam.totalMarks}
            </p>
          </div>
        </div>

        {/* Detailed Guidelines List */}
        <div className="space-y-1.5 text-[11px] text-slate-700 dark:text-slate-300 pt-1 font-medium">
          <div className="flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-[#0B2A97] dark:text-blue-400 shrink-0" />
            <span className="truncate">Center: {exam.center}</span>
          </div>

          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#0B2A97] dark:text-blue-400 shrink-0" />
            <span>Language: {exam.languages}</span>
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0B2A97] dark:text-blue-400 shrink-0" />
            <span>Negative Marking: {exam.markingScheme}</span>
          </div>

          <div className="flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#0B2A97] dark:text-blue-400 shrink-0" />
            <span>{exam.features}</span>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="flex items-center gap-2 pt-4">
        <button
          onClick={() => onAttempt && onAttempt(exam.id)}
          className="flex-1 bg-[#032282] hover:bg-[#02185B] text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-md shadow-blue-900/15 flex items-center justify-center gap-2"
        >
          Attempt Test Series
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onBookmark && onBookmark(exam.id)}
          className={`p-2.5 bg-white dark:bg-[#121826] border rounded-xl transition-all ${
            exam.isBookmarked
              ? "border-[#032282] text-[#032282] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40"
              : "border-slate-200 dark:border-[#222D42] text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1A2234]"
          }`}
          title="Add to Wishlist"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default StudentLiveExamCard;