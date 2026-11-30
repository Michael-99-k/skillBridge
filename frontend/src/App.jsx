import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home/Home";
import AllJobs from "./pages/AllJobs";
import About from "./pages/AboutUs";
import Contact from "./pages/ContactUs";
import JobDetails from "./pages/JobDetails";

import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import JobSeeker from "./pages/auth/signup/JobSeeker";
import EmployerSignup from "./pages/auth/signup/Employer";
import Unauthorized from "./pages/Unauthorized";

import PublicLayout from "./layout/Public.jsx";
import AdminLayout from "./layout/AdminLayout.jsx";
import EmployerLayout from "./layout/EmployerLayout.jsx";
import JobSeekerlayout from "./layout/JobSeekerLayout.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminEmployer from "./pages/admin/AdminEmployer.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import AdminJobSeeker from "./pages/admin/AdminJobSeekers.jsx";
import Jobs from "./pages/admin/Jobs.jsx";

import EmployerDashboard from "./pages/employer/EmployerDashboard.jsx";
import JobList from "./pages/employer/JobList.jsx";
import Applicants from "./pages/employer/Applicants.jsx";
import JobPost from "./pages/employer/JobPost.jsx";
import EmployerSettings from "./pages/employer/EmployerSettings.jsx";

import JobSeekerdashboard from "./pages/jobseeker/Dashboard.jsx";
import JobSeekerApplication from "./pages/jobseeker/Applications.jsx";
import SeekerHelp from "./pages/jobseeker/Help.jsx";
import SeekerSettings from "./pages/jobseeker/Settings.jsx";
import Skills from "./pages/jobseeker/Skills.jsx";

// Import the guards we created
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";

function App() {
  return (
    <div>
      <Toaster />
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/all-jobs" element={<AllJobs />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/job-details/:id" element={<JobDetails />} />

          {/* Guest-only routes (Blocks logged-in users from viewing Login/Register) */}
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <GuestRoute>
                <SignUp />
              </GuestRoute>
            }
          />
          <Route
            path="/job-seekers"
            element={
              <GuestRoute>
                <JobSeeker />
              </GuestRoute>
            }
          />
          <Route
            path="/employers"
            element={
              <GuestRoute>
                <EmployerSignup />
              </GuestRoute>
            }
          />
        </Route>

        {/* Admin routes — role: admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="job-seekers" element={<AdminJobSeeker />} />
          <Route path="employers" element={<AdminEmployer />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="jobs" element={<Jobs />} />
        </Route>

        {/* Employer routes — role: employer */}
        <Route
          path="/employer"
          element={
            <ProtectedRoute allowedRole="employer">
              <EmployerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<EmployerDashboard />} />
          <Route path="jobs" element={<JobList />} />
          <Route path="applicants" element={<Applicants />} />
          <Route path="post-job" element={<JobPost />} />
          <Route path="settings" element={<EmployerSettings />} />
        </Route>

        {/* Job seeker routes — role: jobseeker */}
        <Route
          path="/job-seeker"
          element={
            <ProtectedRoute allowedRole="jobseeker">
              <JobSeekerlayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<JobSeekerdashboard />} />
          <Route path="applications" element={<JobSeekerApplication />} />
          <Route path="skills" element={<Skills />} />
          <Route path="settings" element={<SeekerSettings />} />
          <Route path="help" element={<SeekerHelp />} />
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
