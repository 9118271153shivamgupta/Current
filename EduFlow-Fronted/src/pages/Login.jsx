import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState(""); // Email or Username
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  // API State Handling
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          identifier, // Supports both Email & Username in Backend
          email: identifier, // Fallback if backend expects 'email' key
          password 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid credentials!");
      }

      // 1. Save Token & User Metadata in LocalStorage
      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userInfo", JSON.stringify(data.user || data));

      // 2. Dynamic Redirect based on Role (Center vs Student)
      const userRole = data.role || data.user?.role;
      if (userRole === "center") {
        navigate("/center/dashboard");
      } else {
        navigate("/dashboard"); // or /home
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen lg:h-screen lg:max-h-screen bg-[#F0F4FF] text-[#0A192F] font-['Poppins',sans-serif] relative flex items-center justify-center px-8 sm:px-14 md:px-24 lg:px-32 xl:px-44 overflow-x-hidden overflow-y-auto lg:overflow-hidden selection:bg-[#002687] selection:text-white">

      {/* Background Soft Purple Gradient Curved Wave */}
      <div className="absolute top-0 left-0 right-0 h-[60%] bg-gradient-to-b from-[#DCE7FF] via-[#EAEFFF] to-[#F5F8FF] rounded-b-[100px] lg:rounded-b-[160px] -z-0 pointer-events-none opacity-90" />
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl -z-0 pointer-events-none" />

      {/* Main Grid Content */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-6">

        {/* ================= LEFT SIDE BRANDING & INFO ================= */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-5 lg:pr-6">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2.5">
              <div className="bg-[#002687] text-white px-2.5 py-1 rounded-lg font-extrabold text-lg tracking-tight shadow-md shadow-blue-900/20">
                eP
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-[#002687] tracking-tight">
                EduFlow Pro
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
              ENTERPRISE EXAMINATION PLATFORM
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <span className="bg-[#001D6E] text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              30-DAY SESSION SECURITY
            </span>
            <span className="bg-white/80 text-slate-700 text-[11px] font-semibold px-3 py-1 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-sm flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              AUTHENTICATOR 2FA ENGINE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight">
            <span className="text-[#000000]">
              Next–Gen Online <br />
              Examination
            </span>{" "}
            <br />
            <span className="text-[#002687]">
              & LMS Assessment <br />
              Engine
            </span>
          </h1>

          <p className="text-slate-500 text-xs sm:text-sm max-w-lg leading-relaxed font-normal">
            Comprehensive examination portal for SSC CGL, RRB NTPC, Banking, UPSC, and State Exams with center-wise mock test series, live merit rankings, and detailed solutions.
          </p>

          <div className="flex items-center gap-8 py-2.5 border-b border-slate-200/60 max-w-md">
            <div className="flex items-center gap-3">
              <div className="text-slate-600">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-[#001D6E] leading-tight">2,400+</span>
                <span className="text-[11px] text-slate-400 font-medium">Questions Bank</span>
              </div>
            </div>

            <div className="h-7 w-[1px] bg-slate-200" />

            <div className="flex items-center gap-3">
              <div className="text-slate-600">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-[#001D6E] leading-tight">180+</span>
                <span className="text-[11px] text-slate-400 font-medium">Test Papers</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE FORM CARD ================= */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
          <div className="bg-white p-7 sm:p-9 rounded-3xl shadow-xl shadow-blue-900/10 border border-white w-full max-w-[420px]">

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#001D6E] tracking-tight">
                Sign in to your account
              </h2>
              <p className="text-slate-400 text-xs mt-1 font-medium">
                Enter your credentials to access your dashboard
              </p>
            </div>

            {/* Error Message Box */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  EMAIL / USERNAME
                </label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="email@eduflow.com or username"
                    className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  PASSWORD
                </label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-[#002687] focus:ring-[#002687] accent-[#002687] cursor-pointer"
                  />
                  Remember 30 Days
                </label>
                <Link
                  to="/forgot-password"
                  className="font-bold text-[#002687] hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 bg-[#002687] hover:bg-[#00195C] active:scale-[0.99] text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md shadow-blue-900/20 text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && (
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                )}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register/student"
                className="font-bold text-[#002687] hover:underline"
              >
                Register as Student
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;






// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [remember, setRemember] = useState(true);
  
//   // API State Handling
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Something went wrong!");
//       }

//       // 1. Token aur User Data Save karein
//       localStorage.setItem("userToken", data.token);
//       localStorage.setItem("userInfo", JSON.stringify(data));

//       // 2. Redirect based on role or home
//       navigate("/home");
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full min-h-screen lg:h-screen lg:max-h-screen bg-[#F0F4FF] text-[#0A192F] font-['Poppins',sans-serif] relative flex items-center justify-center px-8 sm:px-14 md:px-24 lg:px-32 xl:px-44 overflow-x-hidden overflow-y-auto lg:overflow-hidden selection:bg-[#002687] selection:text-white">
      
//       {/* Background Soft Purple Gradient Curved Wave */}
//       <div className="absolute top-0 left-0 right-0 h-[60%] bg-gradient-to-b from-[#DCE7FF] via-[#EAEFFF] to-[#F5F8FF] rounded-b-[100px] lg:rounded-b-[160px] -z-0 pointer-events-none opacity-90" />
//       <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl -z-0 pointer-events-none" />

//       {/* Main Grid Content */}
//       <div className="relative z-10 w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-6">
        
//         {/* ================= LEFT SIDE BRANDING & INFO ================= */}
//         <div className="lg:col-span-7 flex flex-col justify-center gap-5 lg:pr-6">
//           <div className="flex flex-col gap-0.5">
//             <div className="flex items-center gap-2.5">
//               <div className="bg-[#002687] text-white px-2.5 py-1 rounded-lg font-extrabold text-lg tracking-tight shadow-md shadow-blue-900/20">
//                 eP
//               </div>
//               <span className="text-2xl sm:text-3xl font-bold text-[#002687] tracking-tight">
//                 EduFlow Pro
//               </span>
//             </div>
//             <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
//               ENTERPRISE EXAMINATION PLATFORM
//             </span>
//           </div>

//           <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
//             <span className="bg-[#001D6E] text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
//               <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//               </svg>
//               30-DAY SESSION SECURITY
//             </span>
//             <span className="bg-white/80 text-slate-700 text-[11px] font-semibold px-3 py-1 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-sm flex items-center gap-1.5">
//               <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
//               </svg>
//               AUTHENTICATOR 2FA ENGINE
//             </span>
//           </div>

//           <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight">
//             <span className="text-[#000000]">
//               Next–Gen Online <br />
//               Examination
//             </span>{" "}
//             <br />
//             <span className="text-[#002687]">
//               & LMS Assessment <br />
//               Engine
//             </span>
//           </h1>

//           <p className="text-slate-500 text-xs sm:text-sm max-w-lg leading-relaxed font-normal">
//             Comprehensive examination portal for SSC CGL, RRB NTPC, Banking, UPSC, and State Exams with center-wise mock test series, live merit rankings, and detailed solutions.
//           </p>

//           <div className="flex items-center gap-8 py-2.5 border-b border-slate-200/60 max-w-md">
//             <div className="flex items-center gap-3">
//               <div className="text-slate-600">
//                 <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//                 </svg>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-base font-bold text-[#001D6E] leading-tight">2,400+</span>
//                 <span className="text-[11px] text-slate-400 font-medium">Questions Bank</span>
//               </div>
//             </div>

//             <div className="h-7 w-[1px] bg-slate-200" />

//             <div className="flex items-center gap-3">
//               <div className="text-slate-600">
//                 <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V5" />
//                 </svg>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-base font-bold text-[#001D6E] leading-tight">180+</span>
//                 <span className="text-[11px] text-slate-400 font-medium">Test Papers</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= RIGHT SIDE FORM CARD ================= */}
//         <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
//           <div className="bg-white p-7 sm:p-9 rounded-3xl shadow-xl shadow-blue-900/10 border border-white w-full max-w-[420px]">
            
//             <div className="mb-6">
//               <h2 className="text-2xl font-bold text-[#001D6E] tracking-tight">
//                 Sign in to your account
//               </h2>
//               <p className="text-slate-400 text-xs mt-1 font-medium">
//                 Enter your credentials to access your dashboard
//               </p>
//             </div>

//             {/* Error Message Box */}
//             {error && (
//               <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
//                 <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//                 <span>{error}</span>
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="space-y-1.5">
//                 <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
//                   EMAIL / USERNAME
//                 </label>
//                 <div className="relative flex items-center">
//                   <div className="absolute left-3.5 text-slate-400 pointer-events-none">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <input
//                     type="email"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="student@eduflow.com"
//                     className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-1.5">
//                 <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
//                   PASSWORD
//                 </label>
//                 <div className="relative flex items-center">
//                   <div className="absolute left-3.5 text-slate-400 pointer-events-none">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                     </svg>
//                   </div>
//                   <input
//                     type="password"
//                     required
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••••••"
//                     className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
//                   />
//                 </div>
//               </div>

//               <div className="flex items-center justify-between text-xs pt-1">
//                 <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer select-none">
//                   <input
//                     type="checkbox"
//                     checked={remember}
//                     onChange={(e) => setRemember(e.target.checked)}
//                     className="h-3.5 w-3.5 rounded border-slate-300 text-[#002687] focus:ring-[#002687] accent-[#002687] cursor-pointer"
//                   />
//                   Remember 30 Days
//                 </label>
//                 <Link
//                   to="/forgot-password"
//                   className="font-bold text-[#002687] hover:underline transition-colors"
//                 >
//                   Forgot Password?
//                 </Link>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full mt-3 bg-[#002687] hover:bg-[#00195C] active:scale-[0.99] text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md shadow-blue-900/20 text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70"
//               >
//                 {loading ? "Signing in..." : "Sign In"}
//                 {!loading && (
//                   <svg
//                     className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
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

//             <div className="mt-5 text-center text-xs text-slate-500">
//               Don't have an account?{" "}
//               <Link
//                 to="/register/student"
//                 className="font-bold text-[#002687] hover:underline"
//               >
//                 Register as Student
//               </Link>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Login;




// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate(); // Navigation hook

//   const [email, setEmail] = useState("manish@ixen.com");
//   const [password, setPassword] = useState("••••••••••••");
//   const [remember, setRemember] = useState(true);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Logging in:", { email, password, remember });

//     // Home Page par redirect karega
//     navigate("/home");
//   };

//   return (
//     // Outer Screen Frame: Increased side padding to match exact blue line margins
//     <div className="w-full min-h-screen lg:h-screen lg:max-h-screen bg-[#F0F4FF] text-[#0A192F] font-['Poppins',sans-serif] relative flex items-center justify-center px-8 sm:px-14 md:px-24 lg:px-32 xl:px-44 overflow-x-hidden overflow-y-auto lg:overflow-hidden selection:bg-[#002687] selection:text-white">
      
//       {/* Background Soft Purple Gradient Curved Wave */}
//       <div className="absolute top-0 left-0 right-0 h-[60%] bg-gradient-to-b from-[#DCE7FF] via-[#EAEFFF] to-[#F5F8FF] rounded-b-[100px] lg:rounded-b-[160px] -z-0 pointer-events-none opacity-90" />
//       <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-3xl -z-0 pointer-events-none" />

//       {/* Main Grid Content */}
//       <div className="relative z-10 w-full max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-6">
        
//         {/* ================= LEFT SIDE BRANDING & INFO ================= */}
//         <div className="lg:col-span-7 flex flex-col justify-center gap-5 lg:pr-6">
          
//           {/* Logo Section */}
//           <div className="flex flex-col gap-0.5">
//             <div className="flex items-center gap-2.5">
//               <div className="bg-[#002687] text-white px-2.5 py-1 rounded-lg font-extrabold text-lg tracking-tight shadow-md shadow-blue-900/20">
//                 eP
//               </div>
//               <span className="text-2xl sm:text-3xl font-bold text-[#002687] tracking-tight">
//                 EduFlow Pro
//               </span>
//             </div>
//             <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
//               ENTERPRISE EXAMINATION PLATFORM
//             </span>
//           </div>

//           {/* Badges */}
//           <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
//             <span className="bg-[#001D6E] text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
//               <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//               </svg>
//               30-DAY SESSION SECURITY
//             </span>
//             <span className="bg-white/80 text-slate-700 text-[11px] font-semibold px-3 py-1 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-sm flex items-center gap-1.5">
//               <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
//               </svg>
//               AUTHENTICATOR 2FA ENGINE
//             </span>
//           </div>

//           {/* HEADING */}
//           <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight">
//             <span className="text-[#000000]">
//               Next–Gen Online <br />
//               Examination
//             </span>{" "}
//             <br />
//             <span className="text-[#002687]">
//               & LMS Assessment <br />
//               Engine
//             </span>
//           </h1>

//           {/* Subtitle Description */}
//           <p className="text-slate-500 text-xs sm:text-sm max-w-lg leading-relaxed font-normal">
//             Comprehensive examination portal for SSC CGL, RRB NTPC, Banking, UPSC, and State Exams with center-wise mock test series, live merit rankings, and detailed solutions.
//           </p>

//           {/* Stats Bar */}
//           <div className="flex items-center gap-8 py-2.5 border-b border-slate-200/60 max-w-md">
//             <div className="flex items-center gap-3">
//               <div className="text-slate-600">
//                 <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//                 </svg>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-base font-bold text-[#001D6E] leading-tight">2,400+</span>
//                 <span className="text-[11px] text-slate-400 font-medium">Questions Bank</span>
//               </div>
//             </div>

//             <div className="h-7 w-[1px] bg-slate-200" />

//             <div className="flex items-center gap-3">
//               <div className="text-slate-600">
//                 <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V5" />
//                 </svg>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-base font-bold text-[#001D6E] leading-tight">180+</span>
//                 <span className="text-[11px] text-slate-400 font-medium">Test Papers</span>
//               </div>
//             </div>
//           </div>

//           {/* Static Demo Links */}
//           <div className="flex flex-col gap-2 pt-1">
//             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
//               DIRECT PORTAL SUITE DEMO LINKS
//             </span>
//             <div className="flex flex-wrap gap-2">
//               <span className="bg-[#EBF1FF] text-[#002687] text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200/40">
//                 Student Portal
//               </span>
//               <span className="bg-[#EBF1FF] text-[#002687] text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200/40">
//                 Teacher Suite
//               </span>
//               <span className="bg-[#EBF1FF] text-[#002687] text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200/40">
//                 Center Admin
//               </span>
//             </div>
//           </div>

//         </div>

//         {/* ================= RIGHT SIDE FORM CARD ================= */}
//         <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
//           <div className="bg-white p-7 sm:p-9 rounded-3xl shadow-xl shadow-blue-900/10 border border-white w-full max-w-[420px]">
            
//             {/* Header */}
//             <div className="mb-6">
//               <h2 className="text-2xl font-bold text-[#001D6E] tracking-tight">
//                 Sign in to your account
//               </h2>
//               <p className="text-slate-400 text-xs mt-1 font-medium">
//                 Enter your credentials to access your dashboard
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4">
              
//               {/* Email / Username */}
//               <div className="space-y-1.5">
//                 <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
//                   EMAIL / USERNAME
//                 </label>
//                 <div className="relative flex items-center">
//                   <div className="absolute left-3.5 text-slate-400 pointer-events-none">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                   <input
//                     type="text"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="manish@ixen.com"
//                     className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
//                   />
//                 </div>
//               </div>

//               {/* Password */}
//               <div className="space-y-1.5">
//                 <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
//                   PASSWORD
//                 </label>
//                 <div className="relative flex items-center">
//                   <div className="absolute left-3.5 text-slate-400 pointer-events-none">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                     </svg>
//                   </div>
//                   <input
//                     type="password"
//                     required
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     placeholder="••••••••••••"
//                     className="w-full pl-10 pr-4 py-2.5 text-xs font-medium text-slate-800 border border-slate-200/90 rounded-xl bg-[#F8FAFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#002687] focus:border-transparent transition-all placeholder:text-slate-400"
//                   />
//                 </div>
//               </div>

//               {/* Remember & Forgot Password */}
//               <div className="flex items-center justify-between text-xs pt-1">
//                 <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer select-none">
//                   <input
//                     type="checkbox"
//                     checked={remember}
//                     onChange={(e) => setRemember(e.target.checked)}
//                     className="h-3.5 w-3.5 rounded border-slate-300 text-[#002687] focus:ring-[#002687] accent-[#002687] cursor-pointer"
//                   />
//                   Remember 30 Days
//                 </label>
//                 <Link
//                   to="/forgot-password"
//                   className="font-bold text-[#002687] hover:underline transition-colors"
//                 >
//                   Forgot Password?
//                 </Link>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 className="w-full mt-3 bg-[#002687] hover:bg-[#00195C] active:scale-[0.99] text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-md shadow-blue-900/20 text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer"
//               >
//                 Sign In
//                 <svg
//                   className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2.5"
//                     d="M14 5l7 7m0 0l-7 7m7-7H3"
//                   />
//                 </svg>
//               </button>
//             </form>

//             {/* Register Option */}
//             <div className="mt-5 text-center text-xs text-slate-500">
//               Don't have an account?{" "}
//               <Link
//                 to="/register/student"
//                 className="font-bold text-[#002687] hover:underline"
//               >
//                 Register as Student
//               </Link>
//             </div>

//             {/* Bottom Security Note */}
//             <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium">
//               <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//               </svg>
//               <span>30–Day Session & Google Authenticator Protection</span>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Login;
