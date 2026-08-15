import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StudentRegisterForm = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("competitive");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    state: "Delhi",
    city: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    const categoryMapping = {
      competitive: "Competitive Exam Student",
      school: "School Student",
      college: "College Student",
    };

    const payload = {
      name: formData.fullName,
      email: formData.email,
      password: formData.password,
      mobile: formData.mobile,
      category: categoryMapping[selectedCategory] || selectedCategory,
      state: formData.state,
      city: formData.city,
      role: "STUDENT",
    };

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;

      if (data.token) {
        localStorage.setItem("userToken", data.token);
        localStorage.setItem("userInfo", JSON.stringify(data.user));
      }

      alert("Registration Successful! Please sign in to continue.");
      navigate("/");
    } catch (error) {
      console.error("Backend Error:", error);
      if (error.response && error.response.data && error.response.data.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Registration failed! Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 text-xs rounded-xl text-center font-medium">
          {errorMessage}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* 1. CHOOSE STUDENT CATEGORY */}
        <div>
          <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
            1. CHOOSE STUDENT CATEGORY
          </label>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Option 1: Competitive Exam */}
            <div
              onClick={() => setSelectedCategory("competitive")}
              className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
                selectedCategory === "competitive"
                  ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <svg
                  className={`w-5 h-5 ${
                    selectedCategory === "competitive" ? "text-white" : "text-[#0B2A97]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                </svg>
                {selectedCategory === "competitive" && (
                  <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                )}
              </div>
              <h3 className="font-bold text-xs md:text-sm">Competitive Exam</h3>
              <p
                className={`text-[11px] mt-0.5 ${
                  selectedCategory === "competitive"
                    ? "text-blue-100"
                    : "text-slate-400"
                }`}
              >
                SSC, UPSC, Banking & Railway
              </p>
            </div>

            {/* Option 2: School Student */}
            <div
              onClick={() => setSelectedCategory("school")}
              className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
                selectedCategory === "school"
                  ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
                  : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <svg
                  className={`w-5 h-5 ${
                    selectedCategory === "school" ? "text-white" : "text-[#0B2A97]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0v-5a2 2 0 012-2h2a2 2 0 012 2v5m-6 0h6"
                  />
                </svg>
                {selectedCategory === "school" && (
                  <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                )}
              </div>
              <h3 className="font-bold text-xs md:text-sm">School Student</h3>
              <p
                className={`text-[11px] mt-0.5 ${
                  selectedCategory === "school"
                    ? "text-blue-100"
                    : "text-slate-400"
                }`}
              >
                Class 6th to 12th
              </p>
            </div>

            {/* Option 3: College Student */}
            <div
              onClick={() => setSelectedCategory("college")}
              className={`p-3.5 rounded-xl border cursor-pointer relative transition-all ${
                selectedCategory === "college"
                  ? "bg-[#0B2A97] border-[#0B2A97] text-white shadow-md"
                  : "bg-slate-50/50 border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <svg
                  className={`w-5 h-5 ${
                    selectedCategory === "college" ? "text-white" : "text-[#0B2A97]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                {selectedCategory === "college" && (
                  <span className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                )}
              </div>
              <h3 className="font-bold text-xs md:text-sm">College Student</h3>
              <p
                className={`text-[11px] mt-0.5 ${
                  selectedCategory === "college"
                    ? "text-blue-100"
                    : "text-slate-400"
                }`}
              >
                Degree Programs
              </p>
            </div>
          </div>
        </div>

        {/* 2. PERSONAL DETAILS */}
        <div>
          <label className="block text-xs font-bold text-slate-700 tracking-wider uppercase mb-2.5">
            2. PERSONAL DETAILS
          </label>

          <div className="space-y-3">
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </span>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Full Name..."
                className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email address..."
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
                />
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  placeholder="Mobile number..."
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  placeholder="Password (min 8 chars)..."
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
                />
              </div>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  placeholder="Confirm Password..."
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] text-slate-700 font-medium"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City / Town..."
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-[#F6F9FF] text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2A97] placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#0B2A97] hover:bg-[#071D6C] disabled:bg-slate-400 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs md:text-sm mt-2 cursor-pointer"
        >
          {loading ? "Submitting..." : "Create Account & Sign In"}
          {!loading && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    </>
  );
};

export default StudentRegisterForm;