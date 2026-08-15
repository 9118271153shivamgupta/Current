import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Courses from "../pages/Courses";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import RegisterStudent from "../pages/RegisterStudent";
import RegisterCenter from "../pages/RegisterCenter";
import StudentDashboard from "../pages/StudentDashboard";
import StudentDashboardPage from "../pages/StudentDashboardPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Login />,
      },
      {
        path: "/register/student",
        element: <RegisterStudent />,
      },
      {
        path: "/register/center",
        element: <RegisterCenter />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/home",
        element: <Home />,
      },
      {
        // Add exact path for Student Dashboard
        path: "/StudentDashboardPage",
        element: <StudentDashboardPage />,
      },
    ],
  },
]);