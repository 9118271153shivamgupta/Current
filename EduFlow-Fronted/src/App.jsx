import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* <Navbar /> */}
      <main className=" max-w-9xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default App;




// import { Outlet, Link } from "react-router-dom";

// const App = () => {
//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
//       {/* Navbar */}
//       <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
//         <h1 className="text-xl font-bold text-indigo-600">LMS Portal</h1>
//         <div className="flex gap-6 font-medium">
//           <Link to="/" className="hover:text-indigo-600 transition-colors">
//             Home
//           </Link>
//           <Link to="/courses" className="hover:text-indigo-600 transition-colors">
//             Courses
//           </Link>
//           <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">
//             Dashboard
//           </Link>
//         </div>
//       </nav>

//       {/* Dynamic Content */}
//       <main className="p-6 max-w-7xl mx-auto">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default App;