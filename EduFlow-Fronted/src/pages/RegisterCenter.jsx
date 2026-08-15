import { Link, useNavigate } from "react-router-dom";
import CenterRegisterForm from "../components/CenterRegisterForm";


const RegisterCenter = () => {
  const navigate = useNavigate();

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <div
        className="min-h-screen w-screen bg-[#F0F4F9] text-slate-800 px-4 py-6 md:px-8 md:py-8 relative overflow-y-auto flex items-center justify-center"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Background Wave Design */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg
            className="absolute top-0 left-0 w-full h-[650px] text-[#D3E0FA] opacity-75"
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0 L1440,0 L1440,220 C1150,380 900,120 500,280 C250,380 100,240 0,320 Z"
              fill="currentColor"
            />
          </svg>

          <svg
            className="absolute top-0 left-0 w-full h-[700px] text-[#E5EEFF] opacity-60"
            viewBox="0 0 1440 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0 L1440,0 L1440,300 C1200,180 800,420 350,220 C180,140 80,260 0,200 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Main Container */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center">
          {/* Top Header Controls */}
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-[#1C3FAA] hover:bg-white font-semibold text-xs px-4 py-2 rounded-full border border-slate-200 transition-colors shadow-sm"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Sign In
            </Link>

            {/* Toggle Switcher */}
            <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
              <button
                type="button"
                onClick={() => navigate("/register/student")}
                className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors cursor-pointer"
              >
                Student Signup
              </button>
              <button
                type="button"
                className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
              >
                Center Signup
              </button>
            </div>
          </div>

          {/* Registration Card */}
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
                  Center Registration
                </h1>
                <p className="text-slate-500 text-xs md:text-sm mt-1">
                  Register your Institute to manage test series, staff, and student analytics
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#FFF9E6] text-[#B7791F] text-xs font-bold px-3 py-1.5 rounded-full border border-[#FEEBC8]">
                <svg
                  className="w-4 h-4 text-[#B7791F]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
                  />
                </svg>
                Center Account
              </span>
            </div>

            {/* Extracted Form Component */}
            <CenterRegisterForm />

            {/* Footer Info */}
            <div className="mt-4 text-center space-y-1.5">
              <p className="text-xs text-slate-500">
                Already registered?{" "}
                <Link
                  to="/"
                  className="font-bold text-[#0B2A97] hover:underline"
                >
                  Sign In
                </Link>
              </p>
              <p className="text-[11px] text-emerald-600 flex items-center justify-center gap-1 font-medium">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                256-Bit Encrypted & ISO Certified Engine
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterCenter;


// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios"; // 👈 Axios Import Kiya

// const RegisterCenter = () => {
//   const navigate = useNavigate();

//   // State for Center Type selection
//   const [selectedCenterType, setSelectedCenterType] = useState("coaching");

//   // Form State for backend integration
//   const [formData, setFormData] = useState({
//     username: "",
//     instituteName: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     state: "Delhi",
//     city: "",
//   });

//   // Loading state & Error message
//   const [loading, setLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Input Handler
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Submit Handler using Axios
//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setErrorMessage("");

//   if (formData.password !== formData.confirmPassword) {
//     setErrorMessage("Passwords do not match!");
//     return;
//   }

//   const payload = {
//     centerType: selectedCenterType,
//     username: formData.username,
//     instituteName: formData.instituteName,
//     email: formData.email,
//     mobile: formData.mobile,
//     password: formData.password,
//     state: formData.state,
//     city: formData.city,
//   };

//   try {
//     setLoading(true);

//     // 🚀 Exact Backend Route Trigger
//     const response = await axios.post(
//       "http://localhost:5000/api/auth/register/center",
//       payload
//     );

//     if (response.data.success || response.status === 201) {
//       alert("Center Registered Successfully!");
//       navigate("/");
//     }
//   } catch (error) {
//     console.error("Center Registration Error:", error);

//     if (error.response && error.response.data && error.response.data.message) {
//       setErrorMessage(error.response.data.message);
//     } else {
//       setErrorMessage("Something went wrong. Try again!");
//     }
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <>
//       {/* Google Font - Poppins Import */}
//       <link
//         href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
//         rel="stylesheet"
//       />

//       <div
//         className="min-h-screen w-screen bg-[#F0F4F9] text-slate-800 px-4 py-6 md:px-8 md:py-8 relative overflow-y-auto flex items-center justify-center"
//         style={{ fontFamily: "'Poppins', sans-serif" }}
//       >
//         {/* Background Wave Design */}
//         <div className="absolute inset-0 pointer-events-none z-0">
//           <svg
//             className="absolute top-0 left-0 w-full h-[650px] text-[#D3E0FA] opacity-75"
//             viewBox="0 0 1440 600"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M0,0 L1440,0 L1440,220 C1150,380 900,120 500,280 C250,380 100,240 0,320 Z"
//               fill="currentColor"
//             />
//           </svg>

//           <svg
//             className="absolute top-0 left-0 w-full h-[700px] text-[#E5EEFF] opacity-60"
//             viewBox="0 0 1440 600"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M0,0 L1440,0 L1440,300 C1200,180 800,420 350,220 C180,140 80,260 0,200 Z"
//               fill="currentColor"
//             />
//           </svg>
//         </div>

//         {/* Main Container */}
//         <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center">
//           {/* Top Header Controls */}
//           <div className="flex items-center justify-between mb-4">
//             <Link
//               to="/"
//               className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-[#1C3FAA] hover:bg-white font-semibold text-xs px-4 py-2 rounded-full border border-slate-200 transition-colors shadow-sm"
//             >
//               <svg
//                 className="w-3.5 h-3.5"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2.5"
//                   d="M10 19l-7-7m0 0l7-7m-7 7h18"
//                 />
//               </svg>
//               Back to Sign In
//             </Link>

//             {/* Toggle Button: Student Signup vs Center Signup */}
//             <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
//               <button
//                 type="button"
//                 onClick={() => navigate("/register/student")}
//                 className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors"
//               >
//                 Student Signup
//               </button>
//               <button
//                 type="button"
//                 className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
//               >
//                 Center Signup
//               </button>
//             </div>
//           </div>

//           {/* Registration Card */}
//           <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white">
//             {/* Form Title & Yellow Badge Header */}
//             <div className="flex items-start justify-between mb-5">
//               <div>
//                 <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
//                   Center Registration
//                 </h1>
//                 <p className="text-slate-500 text-xs md:text-sm mt-1">
//                   Register your Institute to manage test series, staff, and student analytics
//                 </p>
//               </div>
//               <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#FFF9E6] text-[#B7791F] text-xs font-bold px-3 py-1.5 rounded-full border border-[#FEEBC8]">
//                 <svg
//                   className="w-4 h-4 text-[#B7791F]"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
//                   />
//                 </svg>
//                 Center Account
//               </span>
//             </div>

//             {/* Error Message Display */}
//             {errorMessage && (
//               <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-semibold text-center">
//                 {errorMessage}
//               </div>
//             )}

//             <form className="space-y-5" onSubmit={handleSubmit}>
//               {/* 1. SELECT CENTER TYPE */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
//                   1. SELECT CENTER TYPE
//                 </label>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//                   {/* Option 1: Coaching Institute */}
//                   <div
//                     onClick={() => setSelectedCenterType("coaching")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCenterType === "coaching"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCenterType === "coaching"
//                             ? "text-white"
//                             : "text-[#0B2A97]"
//                         }`}
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="1.8"
//                           d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
//                         />
//                       </svg>
//                       {selectedCenterType === "coaching" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">Coaching Institute</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCenterType === "coaching"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       SSC, Banking & UPSC
//                     </p>
//                   </div>

//                   {/* Option 2: School Campus */}
//                   <div
//                     onClick={() => setSelectedCenterType("school")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCenterType === "school"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCenterType === "school"
//                             ? "text-white"
//                             : "text-[#0B2A97]"
//                         }`}
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="1.8"
//                           d="M12 14l9-5-9-5-9 5 9 5z"
//                         />
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="1.8"
//                           d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
//                         />
//                       </svg>
//                       {selectedCenterType === "school" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">School Campus</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCenterType === "school"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       CBSE & State Board
//                     </p>
//                   </div>

//                   {/* Option 3: College / University */}
//                   <div
//                     onClick={() => setSelectedCenterType("college")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCenterType === "college"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCenterType === "college"
//                             ? "text-white"
//                             : "text-[#0B2A97]"
//                         }`}
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="1.8"
//                           d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
//                         />
//                       </svg>
//                       {selectedCenterType === "college" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">College / University</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCenterType === "college"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       Degree Colleges
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* 2. IDENTIFICATION & CONTACT INFORMATION */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
//                   2. IDENTIFICATION & CONTACT INFORMATION
//                 </label>

//                 <div className="space-y-3">
//                   {/* Username & Institute Name */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="text"
//                         name="username"
//                         value={formData.username}
//                         onChange={handleChange}
//                         required
//                         placeholder="Center Username (e.g. pinnacle-delhi)..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="text"
//                         name="instituteName"
//                         value={formData.instituteName}
//                         onChange={handleChange}
//                         required
//                         placeholder="Center / Institute Name..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                   </div>

//                   {/* Email & Mobile */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         placeholder="Center Email..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="tel"
//                         name="mobile"
//                         value={formData.mobile}
//                         onChange={handleChange}
//                         required
//                         placeholder="Primary Mobile Number..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                   </div>

//                   {/* Passwords */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="password"
//                         name="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         required
//                         minLength={6}
//                         placeholder="Password (min 6 chars)..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="password"
//                         name="confirmPassword"
//                         value={formData.confirmPassword}
//                         onChange={handleChange}
//                         required
//                         placeholder="Confirm Password..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                   </div>

//                   {/* State & City */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                         <svg
//                           className="w-4 h-4"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
//                           />
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                           />
//                         </svg>
//                       </span>
//                       <input
//                         type="text"
//                         name="state"
//                         value={formData.state}
//                         onChange={handleChange}
//                         required
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] text-slate-700 font-medium"
//                       />
//                     </div>
//                     <div>
//                       <input
//                         type="text"
//                         name="city"
//                         value={formData.city}
//                         onChange={handleChange}
//                         required
//                         placeholder="City / Location..."
//                         className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-[#0B2A97] hover:bg-[#071D6C] disabled:bg-slate-400 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs md:text-sm mt-2"
//               >
//                 {loading ? "Registering Center..." : "Register Center"}
//                 {!loading && (
//                   <svg
//                     className="w-4 h-4"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2.5"
//                       d="M14 5l7 7m0 0l-7 7m7-7H3"
//                     />
//                   </svg>
//                 )}
//               </button>
//             </form>

//             {/* Footer Info */}
//             <div className="mt-4 text-center space-y-1.5">
//               <p className="text-xs text-slate-500">
//                 Already registered?{" "}
//                 <Link
//                   to="/"
//                   className="font-bold text-[#0B2A97] hover:underline"
//                 >
//                   Sign In
//                 </Link>
//               </p>
//               <p className="text-[11px] text-emerald-600 flex items-center justify-center gap-1 font-medium">
//                 <svg
//                   className="w-3.5 h-3.5"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//                   />
//                 </svg>
//                 256-Bit Encrypted & ISO Certified Engine
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default RegisterCenter;