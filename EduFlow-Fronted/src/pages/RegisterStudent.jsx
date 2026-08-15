import { Link, useNavigate } from "react-router-dom";
import StudentRegisterForm from "../components/StudentRegisterForm";


const RegisterStudent = () => {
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

            {/* Switch to Center Registration */}
            <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
              <button
                type="button"
                className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
              >
                Student Signup
              </button>
              <button
                type="button"
                onClick={() => navigate("/register/center")}
                className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors cursor-pointer"
              >
                Center Signup
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
                  Student Registration
                </h1>
                <p className="text-slate-500 text-xs md:text-sm mt-1">
                  Create your account to start learning & taking tests
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#EDF3FF] text-[#1C3FAA] text-xs font-bold px-3 py-1.5 rounded-full border border-[#D0E2FF]">
                <svg
                  className="w-4 h-4 text-[#1C3FAA]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                </svg>
                Student Account
              </span>
            </div>

            {/* Extracted Form Component */}
            <StudentRegisterForm />

            {/* Footer Links & Encryption Badge */}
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

export default RegisterStudent;




// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// const RegisterStudent = () => {
//   const navigate = useNavigate();
//   const [selectedCategory, setSelectedCategory] = useState("competitive");

//   // Form State
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     state: "Delhi",
//     city: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Input Change Handler
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Submit Handler using Axios
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage("");

//     // Password Validation
//     if (formData.password !== formData.confirmPassword) {
//       setErrorMessage("Passwords do not match!");
//       return;
//     }

//     // 1. Auto-generate exact Role based on selected Category
//     const roleMapping = {
//       competitive: "Competitive Exam Student",
//       school: "School Student",
//       college: "College Student",
//     };

//     const autoRole = roleMapping[selectedCategory] || "Student";

//     // Payload structured for Backend/Database
//     const payload = {
//       name: formData.fullName,
//       email: formData.email,
//       password: formData.password,
//       mobile: formData.mobile,
//       category: selectedCategory,
//       state: formData.state,
//       city: formData.city,
//       role: autoRole, // Dynamic Role auto-generated here
//     };

//     try {
//       setLoading(true);

//       // Axios POST Request
//       const response = await axios.post(
//         "http://localhost:5000/api/auth/register",
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       const data = response.data;

//       // Agar backend se token aata hai to optional save kar sakte hain
//       if (data.token) {
//         localStorage.setItem("userToken", data.token);
//         localStorage.setItem("userInfo", JSON.stringify(data.user));
//       }

//       alert("Registration Successful! Please sign in to continue.");

//       // 2. Form submit hone ke baad Login page par redirect
//       navigate("/"); 
//     } catch (error) {
//       console.error("Backend Error:", error);
//       if (error.response && error.response.data && error.response.data.message) {
//         setErrorMessage(error.response.data.message);
//       } else {
//         setErrorMessage("Registration failed! Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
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

//             {/* Switch to Center Registration */}
//             <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
//               <button
//                 type="button"
//                 className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
//               >
//                 Student Signup
//               </button>
//               <button
//                 type="button"
//                 onClick={() => navigate("/register/center")}
//                 className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors cursor-pointer"
//               >
//                 Center Signup
//               </button>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white">
//             <div className="flex items-start justify-between mb-5">
//               <div>
//                 <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
//                   Student Registration
//                 </h1>
//                 <p className="text-slate-500 text-xs md:text-sm mt-1">
//                   Create your account to start learning & taking tests
//                 </p>
//               </div>
//               <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#EDF3FF] text-[#1C3FAA] text-xs font-bold px-3 py-1.5 rounded-full border border-[#D0E2FF]">
//                 <svg
//                   className="w-4 h-4 text-[#1C3FAA]"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 14l9-5-9-5-9 5 9 5z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
//                   />
//                 </svg>
//                 Student Account
//               </span>
//             </div>

//             {/* Error Message Box */}
//             {errorMessage && (
//               <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 text-xs rounded-xl text-center font-medium">
//                 {errorMessage}
//               </div>
//             )}

//             <form className="space-y-5" onSubmit={handleSubmit}>
//               {/* 1. CHOOSE STUDENT CATEGORY */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
//                   1. CHOOSE STUDENT CATEGORY
//                 </label>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//                   <div
//                     onClick={() => setSelectedCategory("competitive")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCategory === "competitive"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCategory === "competitive"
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
//                       {selectedCategory === "competitive" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">Competitive Exam</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCategory === "competitive"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       SSC, UPSC, Banking & Railway
//                     </p>
//                   </div>

//                   <div
//                     onClick={() => setSelectedCategory("school")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCategory === "school"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCategory === "school"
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
//                       {selectedCategory === "school" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">School Student</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCategory === "school"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       Class 6th to 12th
//                     </p>
//                   </div>

//                   <div
//                     onClick={() => setSelectedCategory("college")}
//                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
//                       selectedCategory === "college"
//                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
//                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1.5">
//                       <svg
//                         className={`w-5 h-5 ${
//                           selectedCategory === "college"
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
//                           d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
//                         />
//                       </svg>
//                       {selectedCategory === "college" && (
//                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
//                           ✓
//                         </span>
//                       )}
//                     </div>
//                     <h3 className="font-bold text-xs md:text-sm">College Student</h3>
//                     <p
//                       className={`text-[11px] mt-0.5 ${
//                         selectedCategory === "college"
//                           ? "text-blue-100"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       Degree Programs
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* 2. PERSONAL DETAILS */}
//               <div>
//                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
//                   2. PERSONAL DETAILS
//                 </label>

//                 <div className="space-y-3">
//                   <div className="relative">
//                     <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
//                       <svg
//                         className="w-4 h-4"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                         />
//                       </svg>
//                     </span>
//                     <input
//                       type="text"
//                       name="fullName"
//                       value={formData.fullName}
//                       onChange={handleChange}
//                       required
//                       placeholder="Full Name..."
//                       className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                     />
//                   </div>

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
//                         placeholder="Email address..."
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
//                         placeholder="Mobile number..."
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
//                       />
//                     </div>
//                   </div>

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
//                         minLength={8}
//                         placeholder="Password (min 8 chars)..."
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
//                         placeholder="State"
//                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] text-slate-700 font-medium"
//                       />
//                     </div>
//                     <div>
//                       <input
//                         type="text"
//                         name="city"
//                         value={formData.city}
//                         onChange={handleChange}
//                         placeholder="City / Town..."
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
//                 className="w-full bg-[#0B2A97] hover:bg-[#071D6C] disabled:bg-slate-400 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs md:text-sm mt-2 cursor-pointer"
//               >
//                 {loading ? "Submitting..." : "Create Account & Sign In"}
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

//             {/* Footer Links & Encryption Badge */}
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

// export default RegisterStudent;















// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";

// // const RegisterStudent = () => {
// //   // CHANGE 1: State for active category selection
// //     const navigate = useNavigate();
// //   const [selectedCategory, setSelectedCategory] = useState("competitive");

// //   // CHANGE 2: Form State for backend integration
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     email: "",
// //     mobile: "",
// //     password: "",
// //     confirmPassword: "",
// //     state: "Delhi",
// //     city: "",
// //   });

// //   // CHANGE 3: Loading state for backend API call
// //   const [loading, setLoading] = useState(false);

// //   // CHANGE 4: Input Change Handler to capture typed data
// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }));
// //   };

// //   // CHANGE 5: Submit Handler for sending data to Backend
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     // Basic password validation
// //     if (formData.password !== formData.confirmPassword) {
// //       alert("Passwords do not match!");
// //       return;
// //     }

// //     // Payload ready for backend
// //     const payload = {
// //       category: selectedCategory,
// //       ...formData,
// //     };

// //     console.log("Submitting to backend:", payload);

// //     try {
// //       setLoading(true);
      
// //       /* 
// //         FUTURE BACKEND API CALL:
// //         const response = await fetch("https://your-api-domain.com/api/register", {
// //           method: "POST",
// //           headers: { "Content-Type": "application/json" },
// //           body: JSON.stringify(payload)
// //         });
// //         const data = await response.json();
// //       */

// //       // Mock delay
// //       await new Promise((resolve) => setTimeout(resolve, 1000));
// //       alert("Registration Successful!");
      
// //     } catch (error) {
// //       console.error("Backend Error:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       {/* Google Font - Poppins Import */}
// //       <link
// //         href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
// //         rel="stylesheet"
// //       />

// //       {/* CHANGE 6: Increased container height (min-h-screen with padding) */}
// //       <div
// //         className="min-h-screen w-screen bg-[#F0F4F9] text-slate-800 px-4 py-6 md:px-8 md:py-8 relative overflow-y-auto flex items-center justify-center"
// //         style={{ fontFamily: "'Poppins', sans-serif" }}
// //       >
// //         {/* Background Wave Design */}
// //         <div className="absolute inset-0 pointer-events-none z-0">
// //           <svg
// //             className="absolute top-0 left-0 w-full h-[650px] text-[#D3E0FA] opacity-75"
// //             viewBox="0 0 1440 600"
// //             fill="none"
// //             xmlns="http://www.w3.org/2000/svg"
// //           >
// //             <path
// //               d="M0,0 L1440,0 L1440,220 C1150,380 900,120 500,280 C250,380 100,240 0,320 Z"
// //               fill="currentColor"
// //             />
// //           </svg>

// //           <svg
// //             className="absolute top-0 left-0 w-full h-[700px] text-[#E5EEFF] opacity-60"
// //             viewBox="0 0 1440 600"
// //             fill="none"
// //             xmlns="http://www.w3.org/2000/svg"
// //           >
// //             <path
// //               d="M0,0 L1440,0 L1440,300 C1200,180 800,420 350,220 C180,140 80,260 0,200 Z"
// //               fill="currentColor"
// //             />
// //           </svg>
// //         </div>

// //         {/* Main Container */}
// //         <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col justify-center">
// //           {/* Top Header Controls */}
// //           <div className="flex items-center justify-between mb-4">
// //             <Link
// //               to="/"
// //               className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-[#1C3FAA] hover:bg-white font-semibold text-xs px-4 py-2 rounded-full border border-slate-200 transition-colors shadow-sm"
// //             >
// //               <svg
// //                 className="w-3.5 h-3.5"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth="2.5"
// //                   d="M10 19l-7-7m0 0l7-7m-7 7h18"
// //                 />
// //               </svg>
// //               Back to Sign In
// //             </Link>

           
// //            {/* Toggle Button in RegisterStudent.jsx */}
// //     <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
// //     <button
// //         type="button"
// //         className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
// //     >
// //         Student Signup
// //     </button>
// //     <button
// //         type="button"
// //         onClick={() => navigate("/register/center")}
// //         className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors"
// //     >
// //         Center Signup
// //     </button>
// //     </div>
// //           </div>

// //           {/* CHANGE 7: Slightly increased padding for vertical height */}
// //           <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white">
// //             {/* Form Title & Badge Header */}
// //             <div className="flex items-start justify-between mb-5">
// //               <div>
// //                 <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
// //                   Student Registration
// //                 </h1>
// //                 <p className="text-slate-500 text-xs md:text-sm mt-1">
// //                   Create your account to start learning & taking tests
// //                 </p>
// //               </div>
// //               <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#EDF3FF] text-[#1C3FAA] text-xs font-bold px-3 py-1.5 rounded-full border border-[#D0E2FF]">
// //                 <svg
// //                   className="w-4 h-4 text-[#1C3FAA]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M12 14l9-5-9-5-9 5 9 5z"
// //                   />
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
// //                   />
// //                 </svg>
// //                 Student Account
// //               </span>
// //             </div>

// //             {/* CHANGE 8: Added onSubmit handler to form */}
// //             <form className="space-y-5" onSubmit={handleSubmit}>
// //               {/* 1. CHOOSE STUDENT CATEGORY */}
// //               <div>
// //                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
// //                   1. CHOOSE STUDENT CATEGORY
// //                 </label>

// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
// //                   {/* Option 1: Competitive Exam */}
// //                   <div
// //                     onClick={() => setSelectedCategory("competitive")}
// //                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "competitive"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-1.5">
// //                       <svg
// //                         className={`w-5 h-5 ${
// //                           selectedCategory === "competitive"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 14l9-5-9-5-9 5 9 5z"
// //                         />
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "competitive" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-xs md:text-sm">Competitive Exam</h3>
// //                     <p
// //                       className={`text-[11px] mt-0.5 ${
// //                         selectedCategory === "competitive"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       SSC, UPSC, Banking & Railway
// //                     </p>
// //                   </div>

// //                   {/* Option 2: School Student */}
// //                   <div
// //                     onClick={() => setSelectedCategory("school")}
// //                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "school"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-1.5">
// //                       <svg
// //                         className={`w-5 h-5 ${
// //                           selectedCategory === "school"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "school" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-xs md:text-sm">School Student</h3>
// //                     <p
// //                       className={`text-[11px] mt-0.5 ${
// //                         selectedCategory === "school"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       Class 6th to 12th
// //                     </p>
// //                   </div>

// //                   {/* Option 3: College Student */}
// //                   <div
// //                     onClick={() => setSelectedCategory("college")}
// //                     className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "college"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-1.5">
// //                       <svg
// //                         className={`w-5 h-5 ${
// //                           selectedCategory === "college"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "college" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-xs md:text-sm">College Student</h3>
// //                     <p
// //                       className={`text-[11px] mt-0.5 ${
// //                         selectedCategory === "college"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       Degree Programs
// //                     </p>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* 2. PERSONAL DETAILS */}
// //               <div>
// //                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
// //                   2. PERSONAL DETAILS
// //                 </label>

// //                 {/* CHANGE 9: Added name, value, onChange to all input fields */}
// //                 <div className="space-y-3">
// //                   {/* Full Name */}
// //                   <div className="relative">
// //                     <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                       <svg
// //                         className="w-4 h-4"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="2"
// //                           d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
// //                         />
// //                       </svg>
// //                     </span>
// //                     <input
// //                       type="text"
// //                       name="fullName"
// //                       value={formData.fullName}
// //                       onChange={handleChange}
// //                       required
// //                       placeholder="Full Name..."
// //                       className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                     />
// //                   </div>

// //                   {/* Email & Mobile */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="email"
// //                         name="email"
// //                         value={formData.email}
// //                         onChange={handleChange}
// //                         required
// //                         placeholder="Email address..."
// //                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                     <div className="relative">
// //                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="tel"
// //                         name="mobile"
// //                         value={formData.mobile}
// //                         onChange={handleChange}
// //                         required
// //                         placeholder="Mobile number..."
// //                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* Passwords */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="password"
// //                         name="password"
// //                         value={formData.password}
// //                         onChange={handleChange}
// //                         required
// //                         minLength={8}
// //                         placeholder="Password (min 8 chars)..."
// //                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                     <div className="relative">
// //                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="password"
// //                         name="confirmPassword"
// //                         value={formData.confirmPassword}
// //                         onChange={handleChange}
// //                         required
// //                         placeholder="Confirm Password..."
// //                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* State & City */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
// //                           />
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="text"
// //                         name="state"
// //                         value={formData.state}
// //                         onChange={handleChange}
// //                         className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] text-slate-700 font-medium"
// //                       />
// //                     </div>
// //                     <div>
// //                       <input
// //                         type="text"
// //                         name="city"
// //                         value={formData.city}
// //                         onChange={handleChange}
// //                         placeholder="City / Town..."
// //                         className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* CHANGE 10: Dynamic Submit Button state for loading */}
// //               <button
// //                 type="submit"
// //                 disabled={loading}
// //                 className="w-full bg-[#0B2A97] hover:bg-[#071D6C] disabled:bg-slate-400 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs md:text-sm mt-2"
// //               >
// //                 {loading ? "Submitting..." : "Create Account & Sign In"}
// //                 {!loading && (
// //                   <svg
// //                     className="w-4 h-4"
// //                     fill="none"
// //                     stroke="currentColor"
// //                     viewBox="0 0 24 24"
// //                   >
// //                     <path
// //                       strokeLinecap="round"
// //                       strokeLinejoin="round"
// //                       strokeWidth="2.5"
// //                       d="M14 5l7 7m0 0l-7 7m7-7H3"
// //                     />
// //                   </svg>
// //                 )}
// //               </button>
// //             </form>

// //             {/* Footer Info */}
// //             <div className="mt-4 text-center space-y-1.5">
// //               <p className="text-xs text-slate-500">
// //                 Already registered?{" "}
// //                 <Link
// //                   to="/"
// //                   className="font-bold text-[#0B2A97] hover:underline"
// //                 >
// //                   Sign In
// //                 </Link>
// //               </p>
// //               <p className="text-[11px] text-emerald-600 flex items-center justify-center gap-1 font-medium">
// //                 <svg
// //                   className="w-3.5 h-3.5"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
// //                   />
// //                 </svg>
// //                 256-Bit Encrypted & ISO Certified Engine
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default RegisterStudent;


// // import { useState } from "react";
// // import { Link } from "react-router-dom";

// // const RegisterStudent = () => {
// //   const [selectedCategory, setSelectedCategory] = useState("competitive");

// //   return (
// //     <>
// //       {/* Google Font - Poppins Import */}
// //       <link
// //         href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
// //         rel="stylesheet"
// //       />

// //       <div
// //         className="min-h-screen bg-[#F0F4F9] text-slate-800 p-4 md:p-10 relative overflow-hidden flex items-center justify-center"
// //         style={{ fontFamily: "'Poppins', sans-serif" }}
// //       >
// //         {/* Background Wave Design */}
// //         <div className="absolute inset-0 pointer-events-none z-0">
// //           <svg
// //             className="absolute top-0 left-0 w-full h-[650px] text-[#D3E0FA] opacity-75"
// //             viewBox="0 0 1440 600"
// //             fill="none"
// //             xmlns="http://www.w3.org/2000/svg"
// //           >
// //             <path
// //               d="M0,0 L1440,0 L1440,220 C1150,380 900,120 500,280 C250,380 100,240 0,320 Z"
// //               fill="currentColor"
// //             />
// //           </svg>

// //           <svg
// //             className="absolute top-0 left-0 w-full h-[700px] text-[#E5EEFF] opacity-60"
// //             viewBox="0 0 1440 600"
// //             fill="none"
// //             xmlns="http://www.w3.org/2000/svg"
// //           >
// //             <path
// //               d="M0,0 L1440,0 L1440,300 C1200,180 800,420 350,220 C180,140 80,260 0,200 Z"
// //               fill="currentColor"
// //             />
// //           </svg>
// //         </div>

// //         {/* Main Container */}
// //         <div className="relative z-10 w-full max-w-4xl mx-auto py-6">
// //           {/* Top Header Controls */}
// //           <div className="flex items-center justify-between mb-6">
// //             <Link
// //               to="/login"
// //               className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md text-[#1C3FAA] hover:bg-white font-semibold text-xs px-4 py-2 rounded-full border border-slate-200 transition-colors shadow-sm"
// //             >
// //               <svg
// //                 className="w-3.5 h-3.5"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth="2.5"
// //                   d="M10 19l-7-7m0 0l7-7m-7 7h18"
// //                 />
// //               </svg>
// //               Back to Sign In
// //             </Link>

// //             {/* Toggle Button */}
// //             <div className="bg-white/80 backdrop-blur-md p-1 rounded-full border border-slate-200 flex items-center shadow-sm">
// //               <button className="bg-[#0B2A97] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors">
// //                 Student Signup
// //               </button>
// //               <button className="text-slate-600 text-xs font-semibold px-4 py-1.5 rounded-full hover:text-slate-900 transition-colors">
// //                 Center Signup
// //               </button>
// //             </div>
// //           </div>

// //           {/* Registration Card */}
// //           <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-white">
// //             {/* Form Title & Badge Header */}
// //             <div className="flex items-start justify-between mb-6">
// //               <div>
// //                 <h1 className="text-2xl md:text-3xl font-extrabold text-[#0D2167]">
// //                   Student Registration
// //                 </h1>
// //                 <p className="text-slate-500 text-xs md:text-sm mt-1">
// //                   Create your account to start learning & taking tests
// //                 </p>
// //               </div>
// //               <span className="hidden sm:inline-flex items-center gap-1.5 bg-[#EDF3FF] text-[#1C3FAA] text-xs font-bold px-3 py-1.5 rounded-full border border-[#D0E2FF]">
// //                 <svg
// //                   className="w-4 h-4 text-[#1C3FAA]"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M12 14l9-5-9-5-9 5 9 5z"
// //                   />
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
// //                   />
// //                 </svg>
// //                 Student Account
// //               </span>
// //             </div>

// //             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
// //               {/* 1. CHOOSE STUDENT CATEGORY */}
// //               <div>
// //                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-3">
// //                   1. CHOOSE STUDENT CATEGORY
// //                 </label>

// //                 <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
// //                   {/* Option 1: Competitive Exam */}
// //                   <div
// //                     onClick={() => setSelectedCategory("competitive")}
// //                     className={`p-4 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "competitive"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-2">
// //                       <svg
// //                         className={`w-6 h-6 ${
// //                           selectedCategory === "competitive"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 14l9-5-9-5-9 5 9 5z"
// //                         />
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "competitive" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-sm">Competitive Exam</h3>
// //                     <p
// //                       className={`text-xs mt-1 ${
// //                         selectedCategory === "competitive"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       SSC, UPSC, Banking & Railway
// //                     </p>
// //                   </div>

// //                   {/* Option 2: School Student */}
// //                   <div
// //                     onClick={() => setSelectedCategory("school")}
// //                     className={`p-4 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "school"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-2">
// //                       <svg
// //                         className={`w-6 h-6 ${
// //                           selectedCategory === "school"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "school" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-sm">School Student</h3>
// //                     <p
// //                       className={`text-xs mt-1 ${
// //                         selectedCategory === "school"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       Class 6th to 12th
// //                     </p>
// //                   </div>

// //                   {/* Option 3: College Student */}
// //                   <div
// //                     onClick={() => setSelectedCategory("college")}
// //                     className={`p-4 rounded-xl border cursor-pointer relative transition-all ${
// //                       selectedCategory === "college"
// //                         ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
// //                         : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
// //                     }`}
// //                   >
// //                     <div className="flex items-center justify-between mb-2">
// //                       <svg
// //                         className={`w-6 h-6 ${
// //                           selectedCategory === "college"
// //                             ? "text-white"
// //                             : "text-[#0B2A97]"
// //                         }`}
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="1.8"
// //                           d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
// //                         />
// //                       </svg>
// //                       {selectedCategory === "college" && (
// //                         <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
// //                           ✓
// //                         </span>
// //                       )}
// //                     </div>
// //                     <h3 className="font-bold text-sm">College Student</h3>
// //                     <p
// //                       className={`text-xs mt-1 ${
// //                         selectedCategory === "college"
// //                           ? "text-blue-100"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       Degree Programs
// //                     </p>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* 2. PERSONAL DETAILS */}
// //               <div>
// //                 <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-3">
// //                   2. PERSONAL DETAILS
// //                 </label>

// //                 <div className="space-y-3">
// //                   {/* Full Name */}
// //                   <div className="relative">
// //                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                       <svg
// //                         className="w-4 h-4"
// //                         fill="none"
// //                         stroke="currentColor"
// //                         viewBox="0 0 24 24"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="2"
// //                           d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
// //                         />
// //                       </svg>
// //                     </span>
// //                     <input
// //                       type="text"
// //                       placeholder="Full Name..."
// //                       className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                     />
// //                   </div>

// //                   {/* Email & Mobile */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="email"
// //                         placeholder="Email address..."
// //                         className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                     <div className="relative">
// //                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="tel"
// //                         placeholder="Mobile number..."
// //                         className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* Passwords */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="password"
// //                         placeholder="Password (min 8 chars)..."
// //                         className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                     <div className="relative">
// //                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="password"
// //                         placeholder="Confirm Password..."
// //                         className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>

// //                   {/* State & City */}
// //                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
// //                     <div className="relative">
// //                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
// //                         <svg
// //                           className="w-4 h-4"
// //                           fill="none"
// //                           stroke="currentColor"
// //                           viewBox="0 0 24 24"
// //                         >
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
// //                           />
// //                           <path
// //                             strokeLinecap="round"
// //                             strokeLinejoin="round"
// //                             strokeWidth="2"
// //                             d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
// //                           />
// //                         </svg>
// //                       </span>
// //                       <input
// //                         type="text"
// //                         defaultValue="Delhi"
// //                         className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] text-slate-700 font-medium"
// //                       />
// //                     </div>
// //                     <div>
// //                       <input
// //                         type="text"
// //                         placeholder="City / Town..."
// //                         className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-[#F6F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
// //                       />
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Create Account Button */}
// //               <button
// //                 type="submit"
// //                 className="w-full bg-[#0B2A97] hover:bg-[#071D6C] text-white font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm mt-2"
// //               >
// //                 Create Account & Sign In
// //                 <svg
// //                   className="w-4 h-4"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2.5"
// //                     d="M14 5l7 7m0 0l-7 7m7-7H3"
// //                   />
// //                 </svg>
// //               </button>
// //             </form>

// //             {/* Footer Info */}
// //             <div className="mt-6 text-center space-y-2">
// //               <p className="text-xs text-slate-500">
// //                 Already registered?{" "}
// //                 <Link
// //                   to="/"
// //                   className="font-bold text-[#0B2A97] hover:underline"
// //                 >
// //                   Sign In
// //                 </Link>
// //               </p>
// //               <p className="text-[11px] text-emerald-600 flex items-center justify-center gap-1 font-medium">
// //                 <svg
// //                   className="w-3.5 h-3.5"
// //                   fill="none"
// //                   stroke="currentColor"
// //                   viewBox="0 0 24 24"
// //                 >
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth="2"
// //                     d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
// //                   />
// //                 </svg>
// //                 256-Bit Encrypted & ISO Certified Engine
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default RegisterStudent;