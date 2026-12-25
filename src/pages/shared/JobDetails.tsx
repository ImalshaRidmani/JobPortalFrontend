import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCandidateProfile, uploadResume } from "../../services/candidateService";
import { getCompanyJobs } from "../../services/companyService";
import { applyForJob, getJobById } from "../../services/jobService";
import type { Job } from "../../types/Job";
import { getApiErrorMessage } from "../../utils/apiError";
import { formatDate } from "../../utils/date";

interface ApplicationForm {
  applicantName: string;
  applicantEmail: string;
  applicantPhoneNumber: string;
  coverLetter: string;
}

const emptyApplication: ApplicationForm = {
  applicantName: "",
  applicantEmail: "",
  applicantPhoneNumber: "",
  coverLetter: "",
};

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const accountType = localStorage.getItem("accountType");
  const isJobSeeker = accountType === "jobseeker";
  const canStartApplication = isJobSeeker || !localStorage.getItem("token");

  const [job, setJob] = useState<Job | null>(null);
  const [canEditJob, setCanEditJob] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editPermissionError, setEditPermissionError] = useState("");
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [application, setApplication] = useState<ApplicationForm>(emptyApplication);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [applicationSaving, setApplicationSaving] = useState(false);
  const [applicationError, setApplicationError] = useState("");
  const [applicationSuccess, setApplicationSuccess] = useState("");
  const applicationFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    let active = true;

    const fetchJob = async () => {
      if (!id) {
        setError("Job not found.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      setCanEditJob(false);
      setEditPermissionError("");

      try {
        const data = await getJobById(id);
        if (active) setJob(data);

        if (localStorage.getItem("accountType") === "employer") {
          try {
            const employerJobs = await getCompanyJobs();
            if (active) setCanEditJob(employerJobs.some((employerJob) => employerJob.id === data.id));
          } catch (permissionError) {
            if (active) {
              setEditPermissionError(
                getApiErrorMessage(permissionError, "Unable to verify whether you can edit this job.")
              );
            }
          }
        }
      } catch (requestError) {
        if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load this job. Please try again later."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchJob();
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (applicationOpen) {
      applicationFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [applicationOpen]);

  const openApplicationForm = async () => {
    if (!localStorage.getItem("token")) {
      navigate("/login", { state: { returnTo: `/jobs/${job?.id}` } });
      return;
    }

    if (localStorage.getItem("accountType") !== "jobseeker") {
      setApplicationError("Sign in with a job seeker account to apply for this job.");
      return;
    }

    setApplicationOpen(true);
    setApplicationError("");
    setProfileLoading(true);

    try {
      const profile = await getCandidateProfile();
      setApplication({
        applicantName: profile.name,
        applicantEmail: profile.email,
        applicantPhoneNumber: profile.phoneNumber ?? "",
        coverLetter: "",
      });
    } catch (requestError) {
      setApplicationError(
        getApiErrorMessage(requestError, "Unable to load your profile. You can still enter your contact details.")
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const updateApplication = (field: keyof ApplicationForm, value: string) => {
    setApplication((current) => ({ ...current, [field]: value }));
    setApplicationError("");
  };

  const submitApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isJobSeeker) {
      setApplicationError("Only job seeker accounts can submit job applications.");
      return;
    }
    if (!id || !resumeFile) {
      setApplicationError("Choose a PDF resume before applying.");
      return;
    }

    setApplicationError("");
    setApplicationSaving(true);
    try {
      const uploadedResume = await uploadResume(resumeFile);
      await applyForJob({
        jobId: Number(id),
        applicantName: application.applicantName.trim(),
        applicantEmail: application.applicantEmail.trim(),
        applicantPhoneNumber: application.applicantPhoneNumber.trim(),
        resumeId: uploadedResume.resumeId,
        coverLetter: application.coverLetter.trim(),
      });
      setApplicationOpen(false);
      setResumeFile(null);
      setApplicationSuccess("Your application was submitted successfully.");
    } catch (requestError) {
      setApplicationError(getApiErrorMessage(requestError, "Unable to submit your application. Please try again."));
    } finally {
      setApplicationSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-gray-500">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p role="alert" className="text-red-500">{error || "Job not found."}</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">

      <h1 className="text-3xl font-bold text-gray-800">
        {job.title}
      </h1>

      <p className="text-lg text-gray-600">
        {job.companyName}
      </p>

      <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
        {job.category}
      </p>

      <p className="text-gray-500">
        📍 {job.location}
      </p>

      <p className="text-green-600 font-semibold">
        💰 LKR {job.salary.toLocaleString()}
      </p>

      <p className="text-sm text-gray-500">
        Open {formatDate(job.openDate)} – {formatDate(job.endDate)}
      </p>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">Job Description</h2>
        <p className="mt-2 text-gray-700 whitespace-pre-line">
          {job.description}
        </p>
      </div>

      {job.requirements.trim() && (
        <div>
          <h2 className="text-xl font-semibold">Requirements</h2>
          <p className="mt-2 whitespace-pre-line text-gray-700">
            {job.requirements}
          </p>
        </div>
      )}

      {editPermissionError && (
        <p role="alert" className="text-sm text-red-600">{editPermissionError}</p>
      )}

      {applicationSuccess && (
        <p role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {applicationSuccess}
        </p>
      )}
      {applicationError && !applicationOpen && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {applicationError}
        </p>
      )}

      {accountType === "employer" ? (
        canEditJob && (
          <Link
            to={`/employer/jobs/${job.id}/edit`}
            className="mt-6 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Edit job
          </Link>
        )
      ) : canStartApplication && (
        <button
          type="button"
          onClick={() => void openApplicationForm()}
          disabled={applicationSaving || Boolean(applicationSuccess)}
          className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Apply Now
        </button>
      )}

      {applicationOpen && isJobSeeker && (
        <form
          ref={applicationFormRef}
          onSubmit={submitApplication}
          className="mt-8 scroll-mt-20 space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900">Apply for {job.title}</h2>
            <p className="mt-1 text-sm text-gray-600">
              Check your contact details and attach a PDF resume. A cover letter is optional.
            </p>
          </div>

          {applicationError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {applicationError}
            </p>
          )}
          {profileLoading && <p className="text-sm text-gray-500">Loading your profile details...</p>}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-gray-700">
              Full name
              <input
                required
                minLength={2}
                maxLength={100}
                value={application.applicantName}
                onChange={(event) => updateApplication("applicantName", event.target.value)}
                className="mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                autoComplete="name"
              />
            </label>
            <label className="block text-sm font-semibold text-gray-700">
              Email address
              <input
                required
                type="email"
                maxLength={254}
                value={application.applicantEmail}
                onChange={(event) => updateApplication("applicantEmail", event.target.value)}
                className="mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                autoComplete="email"
              />
            </label>
            <label className="block text-sm font-semibold text-gray-700 sm:col-span-2">
              Phone number
              <input
                required
                type="tel"
                minLength={7}
                maxLength={30}
                value={application.applicantPhoneNumber}
                onChange={(event) => updateApplication("applicantPhoneNumber", event.target.value)}
                className="mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                autoComplete="tel"
              />
            </label>
          </div>

          <label className="block text-sm font-semibold text-gray-700">
            Resume (PDF, up to 10 MB)
            <input
              required
              type="file"
              accept=".pdf,application/pdf"
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null;
                if (file && !file.name.toLowerCase().endsWith(".pdf")) {
                  setResumeFile(null);
                  setApplicationError("Resume must be a PDF file.");
                  event.target.value = "";
                  return;
                }
                if (file && file.size > 10 * 1024 * 1024) {
                  setResumeFile(null);
                  setApplicationError("Resume must be 10 MB or smaller.");
                  event.target.value = "";
                  return;
                }
                setResumeFile(file);
                setApplicationError("");
              }}
              className="mt-2 block w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:font-semibold file:text-blue-700"
            />
          </label>

          <label className="block text-sm font-semibold text-gray-700">
            Cover letter <span className="font-normal text-gray-500">(optional)</span>
            <textarea
              maxLength={3000}
              rows={5}
              value={application.coverLetter}
              onChange={(event) => updateApplication("coverLetter", event.target.value)}
              className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              placeholder="Tell the employer why you are a good fit."
            />
          </label>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setApplicationOpen(false);
                setResumeFile(null);
                setApplicationError("");
              }}
              disabled={applicationSaving}
              className="h-12 rounded-lg border border-gray-300 px-5 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={applicationSaving || profileLoading}
              className="h-12 rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {applicationSaving ? "Submitting application..." : "Submit application"}
            </button>
          </div>
        </form>
      )}

    </div>
  );
};

export default JobDetails;