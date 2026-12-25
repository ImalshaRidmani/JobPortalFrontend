import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/shared/Home";
import Jobs from "../pages/shared/Jobs";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import VerifyEmail from "../pages/auth/VerifyEmail";
import EmployerDashboard from "../pages/employer/Dashboard";
import CompanyApplication from "../pages/employer/CompanyApplication";
import JobSeekerDashboard from "../pages/jobseeker/Dashboard";
import JobSeekerProfile from "../pages/jobseeker/Profile";
import EmployerRequests from "../pages/admin/EmployerRequests";
import CompanyProfile from "../pages/employer/CompanyProfile";
import CreateJob from "../pages/employer/CreateJob";
import NotFound from "../pages/shared/NotFound";
import JobDetails from "../pages/shared/JobDetails";
import About from "../pages/shared/About";
import Contact from "../pages/shared/Contact";

const ApprovedEmployerRoute = ({ children }: { children: ReactNode }) => {
  const accountType = localStorage.getItem("accountType");
  if (accountType === "employerpending") {
    return <Navigate to="/employer/company-application" replace />;
  }
  if (accountType !== "employer") {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
        </Route>

        <Route path="/employer/dashboard" element={<ApprovedEmployerRoute><EmployerDashboard /></ApprovedEmployerRoute>} />
        <Route path="/employer/company-application" element={<CompanyApplication />} />
        <Route path="/employer/company" element={<ApprovedEmployerRoute><CompanyProfile /></ApprovedEmployerRoute>} />
        <Route path="/employer/jobs/new" element={<ApprovedEmployerRoute><CreateJob /></ApprovedEmployerRoute>} />
        <Route path="/employer/jobs/:id/edit" element={<ApprovedEmployerRoute><CreateJob /></ApprovedEmployerRoute>} />
        <Route path="/jobseeker/dashboard" element={<JobSeekerDashboard />} />
        <Route path="/jobseeker/profile" element={<JobSeekerProfile />} />
        <Route path="/admin/employer-requests" element={<EmployerRequests />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;