import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
      <Link to="/" className="text-xl font-bold text-indigo-600">
        LMS Portal
      </Link>
      
      <div className="flex items-center gap-6 font-medium">
        <Link to="/" className="hover:text-indigo-600 transition-colors">
          Home
        </Link>
        <Link to="/courses" className="hover:text-indigo-600 transition-colors">
          Courses
        </Link>
        <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">
          Dashboard
        </Link>
        
        {/* Login Button */}
        {/* <Link
          to="/login"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm"
        >
          Login
        </Link> */}
      </div>
    </nav>
  );
};

export default Navbar;





// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
//       <h1 className="text-xl font-bold text-indigo-600">LMS Portal</h1>
//       <div className="flex gap-6 font-medium">
//         <Link to="/" className="hover:text-indigo-600 transition-colors">
//           Home
//         </Link>
//         <Link to="/courses" className="hover:text-indigo-600 transition-colors">
//           Courses
//         </Link>
//         <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">
//           Dashboard
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;