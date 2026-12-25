import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Download,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from "lucide-react";
import { getMyCompany, getCompanyJobs } from "../../services/companyService";
import { downloadResume } from "../../services/candidateService";
import {
  acceptApplication,
  getMyApplicants,
  rejectApplication,
} from "../../services/jobService";
import type { Company } from "../../types/Company";
import type { CompanyJob, EmployerApplicant } from "../../types/Employer";
import { getApiErrorMessage } from "../../utils/apiError";
import { formatDate } from "../../utils/date";

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [company, setCompany] = useState<Company | null>(null);
  const [jobs, setJobs] = useState<CompanyJob[]>([]);
  const [applicants, setApplicants] = useState<EmployerApplicant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingApplicationId, setUpdatingApplicationId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const errors: string[] = [];

    const loadDashboard = async () => {
      try {
        const data = await getMyCompany();
        if (active) setCompany(data);
      } catch (requestError) {
        if (!(axios.isAxiosError(requestError) && requestError.response?.status === 404)) {
          errors.push(getApiErrorMessage(requestError, "Unable to load company details."));
        }
      }

      try {
        const data = await getCompanyJobs();
        if (active) setJobs(data);
      } catch (requestError) {
        errors.push(getApiErrorMessage(requestError, "Unable to load your job posts."));
      }

      try {
        const data = await getMyApplicants();
        if (active) setApplicants(data);
      } catch (requestError) {
        errors.push(getApiErrorMessage(requestError, "Unable to load applicant totals."));
      }

      if (active) {
        if (errors.length) setError(errors.join(" "));
        setLoading(false);
      }
    };

    void loadDashboard();
    return () => {
      active = false;
    };
  }, []);

  const companyInitials = company?.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase() || "CO";
  const acceptedApplicants = applicants.filter(
    (applicant) => applicant.status.toLowerCase() === "accepted"
  ).length;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accountType");
    navigate("/login");
  };

  const downloadApplicantResume = async (resumeId: number) => {
    try {
      const resume = await downloadResume(resumeId);
      const url = URL.createObjectURL(resume);
      const link = document.createElement("a");
      link.href = url;
      link.download = "applicant-resume.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to download this resume."));
    }
  };

  const updateApplicationStatus = async (
    applicationId: number,
    status: "Accepted" | "Rejected"
  ) => {
    setUpdatingApplicationId(applicationId);
    setError("");

    try {
      if (status === "Accepted") {
        await acceptApplication(applicationId);
      } else {
        await rejectApplication(applicationId);
      }

      setApplicants((current) =>
        current.map((applicant) =>
          applicant.applicationId === applicationId
            ? { ...applicant, status }
            : applicant
        )
      );
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to update this application status."));
    } finally {
      setUpdatingApplicationId(null);
    }
  };

  const sidebar = (
    <>
      <Link to="/" className="text-xl font-bold text-blue-600">JobPortal</Link>
      <div className="mt-8 rounded-xl border border-gray-200 p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Building2 className="h-5 w-5" /></div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">{company?.name ?? "Set up your company"}</p>
            <p className="text-xs text-gray-500">Employer account</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 space-y-2">
        <Link to="/employer/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-3 font-semibold text-blue-700">
          <LayoutDashboard className="h-5 w-5" /> Overview
        </Link>
        <Link to="/employer/dashboard#job-posts" className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Briefcase className="h-5 w-5" /> My jobs</Link>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Users className="h-5 w-5" /> Candidates</button>
        <Link to="/employer/company" className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Building2 className="h-5 w-5" /> Company profile</Link>
      </nav>

      <div className="mt-auto space-y-2">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Settings className="h-5 w-5" /> Settings</button>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-red-600 hover:bg-red-50"><LogOut className="h-5 w-5" /> Log out</button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {menuOpen && <button aria-label="Close navigation" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white p-6 shadow-sm transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <button onClick={() => setMenuOpen(false)} className="absolute right-4 top-4 lg:hidden" aria-label="Close menu"><X className="h-5 w-5" /></button>
        {sidebar}
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8">
          <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 hover:bg-gray-100 lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          <div>
            <p className="text-sm text-gray-500">Employer dashboard</p>
            <p className="hidden font-semibold text-gray-900 sm:block">Good morning{company ? `, ${company.name}` : ""}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Notifications">
              <Bell className="h-5 w-5" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-bold text-white">{companyInitials}</div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Hiring overview</h1>
              <p className="mt-1 text-gray-500">Manage openings and find your next great hire.</p>
            </div>
            <Link to="/employer/jobs/new" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700">
              <Plus className="h-5 w-5" /> Post a job
            </Link>
          </div>

          {error && <p role="alert" className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Job posts", loading ? "..." : String(jobs.length), "Published positions", "text-blue-600", Briefcase],
              ["Applicants", loading ? "..." : String(applicants.length), "Across your job posts", "text-violet-600", Users],
              ["Accepted", loading ? "..." : String(acceptedApplicants), "Successful applications", "text-emerald-600", CheckCircle2],
              ["Company profile", loading ? "..." : company ? "Ready" : "Not set", "Company setup status", "text-orange-600", Building2],
            ].map(([label, value, detail, color, Icon]) => (
              <article key={String(label)} className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">{String(label)}</p>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50"><Icon className={`h-5 w-5 ${color}`} /></div>
                </div>
                <p className="mt-4 text-3xl font-bold text-gray-900">{String(value)}</p>
                <p className="mt-1 text-sm text-gray-500">{String(detail)}</p>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
            <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                <h2 className="font-bold text-gray-900">Your job posts</h2>
                <Link to="/employer/jobs/new" className="text-sm font-semibold text-blue-600">Post a job</Link>
              </div>
              <div id="job-posts" className="divide-y divide-gray-100">
                {loading ? (
                  <p className="px-5 py-6 text-sm text-gray-500">Loading job posts...</p>
                ) : jobs.length === 0 ? (
                  <div className="px-5 py-6">
                    <p className="text-sm text-gray-500">You have not posted any jobs yet.</p>
                    <Link to={company ? "/employer/jobs/new" : "/employer/company"} className="mt-3 inline-block text-sm font-semibold text-blue-600">
                      {company ? "Post your first job" : "Create your company profile"}
                    </Link>
                  </div>
                ) : jobs.map((job) => (
                  <div key={job.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{job.title}</p>
                      <p className="mt-1 text-sm text-gray-500">{job.category} · {job.location} · LKR {job.salary.toLocaleString()}</p>
                      <p className="mt-1 text-xs text-gray-400">
                        Publish date: {formatDate(job.openDate)} · Deadline: {formatDate(job.endDate)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <Link
                        to={`/employer/jobs/${job.id}/edit`}
                        className="font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Edit
                      </Link>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 px-5 py-4">
                <h2 className="font-bold text-gray-900">Recent applicants</h2>
              </div>
              <div className="max-h-[32rem] divide-y divide-gray-100 overflow-y-auto">
                {loading ? (
                  <p className="p-5 text-sm text-gray-500">Loading applicants...</p>
                ) : applicants.length === 0 ? (
                  <p className="p-5 text-sm text-gray-500">No applications received yet.</p>
                ) : applicants.slice(0, 5).map((applicant) => (
                  <div key={applicant.applicationId} className="space-y-2 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-gray-900">{applicant.applicantName}</p>
                        <p className="truncate text-xs text-gray-500">{applicant.jobTitle}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        applicant.status.toLowerCase() === "accepted"
                          ? "bg-green-50 text-green-700"
                          : applicant.status.toLowerCase() === "rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                      }`}>
                        {applicant.status}
                      </span>
                    </div>
                    <p className="break-all text-sm text-gray-600">{applicant.applicantEmail}</p>
                    {applicant.applicantPhoneNumber && (
                      <p className="text-sm text-gray-600">{applicant.applicantPhoneNumber}</p>
                    )}
                    {applicant.coverLetter && (
                      <p className="line-clamp-3 whitespace-pre-line text-sm text-gray-600">
                        {applicant.coverLetter}
                      </p>
                    )}
                    {applicant.resumeId && (
                      <button
                        type="button"
                        onClick={() => {
                          const resumeId = applicant.resumeId;
                          if (resumeId !== null) void downloadApplicantResume(resumeId);
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        <Download className="h-4 w-4" /> Download resume
                      </button>
                    )}
                    {applicant.status.toLowerCase() === "applied" && (
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => void updateApplicationStatus(applicant.applicationId, "Accepted")}
                          disabled={updatingApplicationId !== null}
                          aria-label={`Accept application from ${applicant.applicantName}`}
                          className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {updatingApplicationId === applicant.applicationId ? "Updating..." : "Accept"}
                        </button>
                        <button
                          type="button"
                          onClick={() => void updateApplicationStatus(applicant.applicationId, "Rejected")}
                          disabled={updatingApplicationId !== null}
                          aria-label={`Reject application from ${applicant.applicantName}`}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
};

export default EmployerDashboard;