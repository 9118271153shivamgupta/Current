import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Radio,
  FileText,
  Settings,
  Search,
  Bell,
  Moon,
  Sun,
  Sliders,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  HelpCircle,
  BarChart2,
} from "lucide-react";

// Placeholder / Sub-Components Import
import StudentDashboard from "./StudentDashboard";
import StudentSettings from "../components/StudentSettings";
import StudentLiveExam from "./StudentLiveExam";
import StudentAnalysis from "../components/StudentAnalysis";

// Temporary Placeholders for pending tabs
const StudentMockTestSeries = () => (
  <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
      Student Mock Test Series Section
    </h2>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
      Here mock test series will be displayed.
    </p>
  </div>
);

const ExamCategories = () => (
  <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
      Exam Categories
    </h2>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
      Explore and choose from various exam categories.
    </p>
  </div>
);

const HelpSupport = () => (
  <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
      Help & Support
    </h2>
    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
      Need help? Reach out to support or check FAQs.
    </p>
  </div>
);

const StudentDashboardPage = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState("Dashboard");

  // Mobile Drawer Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Desktop Collapsed Sidebar State (Expand / Shrink)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Inject 'dark' class to html root
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Live Exam", icon: Radio, badge: "Live" },
    { name: "Mock Test Series", icon: FileText, badge: "New" },
    { name: "Exam Categories", icon: BookOpen },
    { name: "Result Analysis", icon: BarChart2 },
    { name: "Help & Support", icon: HelpCircle },
    { name: "Settings", icon: Settings },
  ];

  // ✅ Fixed renderActiveComponent with unique keys for all tabs
  const renderActiveComponent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <StudentDashboard />;
      case "Live Exam":
        return <StudentLiveExam />;
      case "Mock Test Series":
        return <StudentMockTestSeries />;
      case "Exam Categories":
        return <ExamCategories />;
      case "Result Analysis":
        return <StudentAnalysis />;
      case "Help & Support":
        return <HelpSupport />;
      case "Settings":
        return <StudentSettings />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-900 font-['Poppins',sans-serif] flex text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Mobile Backdrop Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Layout */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen min-h-screen bg-white dark:bg-slate-800 border-r border-slate-200/80 dark:border-slate-700 z-50 flex flex-col justify-between transition-all duration-300 ease-in-out shrink-0 ${
          isSidebarCollapsed ? "lg:w-20" : "lg:w-64"
        } ${
          isSidebarOpen
            ? "translate-x-0 w-64"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex-1 flex flex-col min-h-0">
          {/* Logo Header & Collapse Toggle */}
          <div className="h-16 px-4 lg:px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700 shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 shrink-0 rounded-lg bg-[#0B2A97] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-900/20">
                eP
              </div>
              {!isSidebarCollapsed && (
                <span className="font-bold text-lg text-[#0B2A97] dark:text-blue-400 tracking-tight whitespace-nowrap transition-opacity duration-200">
                  EduFlow Pro
                </span>
              )}
            </div>

            {/* Desktop Sidebar Collapse Toggle Button */}
            <button
              onClick={() => setIsSidebarCollapsed((prev) => !prev)}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <ChevronLeft className="w-5 h-5" />
              )}
            </button>

            {/* Mobile Sidebar Close Button */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links with Internal Scroll */}
          <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto custom-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  title={isSidebarCollapsed ? item.name : ""}
                  onClick={() => {
                    setActiveTab(item.name);
                    setIsSidebarOpen(false); // Mobile menu close on click
                  }}
                  className={`w-full flex items-center ${
                    isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"
                  } py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#0B2A97] text-white shadow-lg shadow-blue-900/20"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    {!isSidebarCollapsed && <span>{item.name}</span>}
                  </div>
                  {!isSidebarCollapsed && item.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Footer Profile */}
        <div
          className={`p-3 m-3 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center shrink-0 ${
            isSidebarCollapsed ? "justify-center" : "gap-3"
          }`}
        >
          <div className="w-9 h-9 shrink-0 rounded-full bg-[#0B2A97] text-white font-semibold flex items-center justify-center text-sm">
            M
          </div>
          {!isSidebarCollapsed && (
            <div className="overflow-hidden">
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                manish
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-wider uppercase font-medium">
                COMPETITIVES
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Body */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200/80 dark:border-slate-700 px-4 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            {/* Search Bar */}
            <div className="relative w-64 md:w-80">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search platform..."
                className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200/80 dark:border-slate-600 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#0B2A97] dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-700 transition-all"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 bg-blue-600 rounded-full absolute top-1.5 right-1.5"></span>
            </button>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2 text-slate-500 dark:text-amber-400 hover:text-slate-800 dark:hover:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors">
              <Sliders className="w-4 h-4" />
            </button>

            <div className="w-8 h-8 rounded-full bg-[#0B2A97] text-white font-medium flex items-center justify-center text-xs ml-1 shadow-sm">
              M
            </div>
          </div>
        </header>

        {/* Dynamic Inner Component Render Area */}
        <main className="p-4 lg:p-8 flex-1 overflow-y-auto">
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
};

export default StudentDashboardPage;












// import React, { useState, useEffect } from "react";
// import {
//   LayoutDashboard,
//   Radio,
//   FileText,
//   Settings,
//   Search,
//   Bell,
//   Moon,
//   Sun,
//   Sliders,
//   Menu,
//   X,
//   ChevronLeft,
//   ChevronRight,
//   /* Future Icons (Import when needed):*/
//   BookOpen,
//   // User,
//   HelpCircle,////
//   BarChart2,
//   // Award,
  
// } from "lucide-react";

// // Placeholder / Sub-Components Import
// import StudentDashboard from "./StudentDashboard";
// import StudentSettings from "../components/StudentSettings";
// import StudentLiveExam from "./StudentLiveExam";
// import StudentAnalysis from "../components/StudentAnalysis";

// const StudentMockTestSeries = () => (
//   <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
//     <h2 className="text-xl font-bold text-slate-800 dark:text-white">
//       Student Mock Test Series Section
//     </h2>
//     <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
//       Here mock test series will be displayed.
//     </p>
//   </div>
// );

// const StudentDashboardPage = () => {
//   // Navigation State
//   const [activeTab, setActiveTab] = useState("Dashboard");

//   // Mobile Drawer Sidebar State
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   // Desktop Collapsed Sidebar State (Expand / Shrink inside-outside)
//   const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

//   // Dark Mode State
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   // Inject 'dark' class to html root
//   useEffect(() => {
//     const root = document.documentElement;
//     if (isDarkMode) {
//       root.classList.add("dark");
//     } else {
//       root.classList.remove("dark");
//     }
//   }, [isDarkMode]);

//   const toggleTheme = () => {
//     setIsDarkMode((prev) => !prev);
//   };

//   const navItems = [
//     { name: "Dashboard", icon: LayoutDashboard },
//     { name: "Live Exam", icon: Radio, badge: "Live" },
//     { name: "Mock Test Series", icon: FileText, badge: "New" },
//     { name: "Exam Categories", icon: BookOpen },
//     { name: "Result Analysis", icon: BarChart2 },
//     { name: "Help & Support", icon: HelpCircle },
//       { name: "Settings", icon: Settings },
//     /* =========================================================
//        FUTURE FEATURES / EXTRA NAV LINKS (ENABLE AS NEEDED)
//        =========================================================*/
//     // { name: "Certificates", icon: Award, badge: "Soon" },
//     // { name: "Profile", icon: User },
    
   
//   ];

//   const renderActiveComponent = () => {
//     switch (activeTab) {
//       case "Dashboard":
//         return <StudentDashboard />;
//       case "Live Exam":
//         return <StudentLiveExam />;
//       case "Mock Test Series":
//         return <StudentMockTestSeries />;
//       case "Mock Test Series":
//         return <StudentAnalysis />;
      
//       case "Settings":
//         return <StudentSettings />;
//       default:
//         return <StudentDashboard />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-900 font-['Poppins',sans-serif] flex text-slate-800 dark:text-slate-100 transition-colors duration-300">
//       {/* Mobile Backdrop Overlay */}
//       {isSidebarOpen && (
//         <div
//           onClick={() => setIsSidebarOpen(false)}
//           className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
//         />
//       )}

//       {/* Sidebar Layout */}
//       <aside
//   className={`fixed lg:sticky top-0 left-0 h-screen min-h-screen bg-white dark:bg-slate-800 border-r border-slate-200/80 dark:border-slate-700 z-50 flex flex-col justify-between transition-all duration-300 ease-in-out shrink-0 ${
//     // Width based on Collapsed state on Desktop
//     isSidebarCollapsed ? "lg:w-20" : "lg:w-64"
//   } ${
//     // Mobile Open/Close State
//     isSidebarOpen
//       ? "translate-x-0 w-64"
//       : "-translate-x-full lg:translate-x-0"
//   }`}
// >
//   <div className="flex-1 flex flex-col min-h-0">
//     {/* Logo Header & Collapse Toggle */}
//     <div className="h-16 px-4 lg:px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700 shrink-0">
//       <div className="flex items-center gap-3 overflow-hidden">
//         <div className="w-8 h-8 shrink-0 rounded-lg bg-[#0B2A97] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-900/20">
//           eP
//         </div>
//         {!isSidebarCollapsed && (
//           <span className="font-bold text-lg text-[#0B2A97] dark:text-blue-400 tracking-tight whitespace-nowrap transition-opacity duration-200">
//             EduFlow Pro
//           </span>
//         )}
//       </div>

//       {/* Desktop Sidebar Collapse Toggle Button */}
//       <button
//         onClick={() => setIsSidebarCollapsed((prev) => !prev)}
//         className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
//         title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
//       >
//         {isSidebarCollapsed ? (
//           <ChevronRight className="w-5 h-5" />
//         ) : (
//           <ChevronLeft className="w-5 h-5" />
//         )}
//       </button>

//       {/* Mobile Sidebar Close Button */}
//       <button
//         onClick={() => setIsSidebarOpen(false)}
//         className="lg:hidden text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
//       >
//         <X className="w-5 h-5" />
//       </button>
//     </div>

//     {/* Navigation Links with Internal Scroll */}
//     <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto custom-scrollbar">
//       {navItems.map((item) => {
//         const Icon = item.icon;
//         const isActive = activeTab === item.name;
//         return (
//           <button
//             key={item.name}
//             title={isSidebarCollapsed ? item.name : ""}
//             onClick={() => {
//               setActiveTab(item.name);
//               setIsSidebarOpen(false); // Mobile menu close on click
//             }}
//             className={`w-full flex items-center ${
//               isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"
//             } py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
//               isActive
//                 ? "bg-[#0B2A97] text-white shadow-lg shadow-blue-900/20"
//                 : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
//             }`}
//           >
//             <div className="flex items-center gap-3">
//               <Icon className="w-4 h-4 shrink-0" />
//               {!isSidebarCollapsed && <span>{item.name}</span>}
//             </div>
//             {!isSidebarCollapsed && item.badge && (
//               <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
//                 {item.badge}
//               </span>
//             )}
//           </button>
//         );
//       })}
//     </nav>
//   </div>

//   {/* User Footer Profile */}
//   <div
//     className={`p-3 m-3 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center shrink-0 ${
//       isSidebarCollapsed ? "justify-center" : "gap-3"
//     }`}
//   >
//     <div className="w-9 h-9 shrink-0 rounded-full bg-[#0B2A97] text-white font-semibold flex items-center justify-center text-sm">
//       M
//     </div>
//     {!isSidebarCollapsed && (
//       <div className="overflow-hidden">
//         <h4 className="font-semibold text-xs text-slate-900 dark:text-white truncate">
//           manish
//         </h4>
//         <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-wider uppercase font-medium">
//           COMPETITIVES
//         </p>
//       </div>
//     )}
//   </div>
// </aside>

//       {/* Main Content Body */}
//       <div className="flex-1 flex flex-col min-w-0">
//         {/* Top Header Bar */}
//         <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200/80 dark:border-slate-700 px-4 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30 transition-colors duration-300">
//           <div className="flex items-center gap-3">
//             <button
//               onClick={() => setIsSidebarOpen(true)}
//               className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
//             >
//               <Menu className="w-5 h-5" />
//             </button>
//             {/* Search Bar */}
//             <div className="relative w-64 md:w-80">
//               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//               <input
//                 type="text"
//                 placeholder="Search platform..."
//                 className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200/80 dark:border-slate-600 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#0B2A97] dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-700 transition-all"
//               />
//             </div>
//           </div>

//           {/* Right Actions */}
//           <div className="flex items-center gap-2 md:gap-3">
//             <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors relative">
//               <Bell className="w-4 h-4" />
//               <span className="w-2 h-2 bg-blue-600 rounded-full absolute top-1.5 right-1.5"></span>
//             </button>

//             {/* Dark Mode Toggle Button */}
//             <button
//               onClick={toggleTheme}
//               title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//               className="p-2 text-slate-500 dark:text-amber-400 hover:text-slate-800 dark:hover:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors"
//             >
//               {isDarkMode ? (
//                 <Sun className="w-4 h-4" />
//               ) : (
//                 <Moon className="w-4 h-4" />
//               )}
//             </button>

//             <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 rounded-full transition-colors">
//               <Sliders className="w-4 h-4" />
//             </button>

//             <div className="w-8 h-8 rounded-full bg-[#0B2A97] text-white font-medium flex items-center justify-center text-xs ml-1 shadow-sm">
//               M
//             </div>
//           </div>
//         </header>

//         {/* Dynamic Inner Component Render Area */}
//         <main className="p-4 lg:p-8 flex-1 overflow-y-auto">
//           {renderActiveComponent()}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default StudentDashboardPage;