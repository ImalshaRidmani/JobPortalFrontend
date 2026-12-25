import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { ArrowLeft, Briefcase } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getMyCompany } from "../../services/companyService";
import { createJob, getEmployerJobForEdit, updateJob } from "../../services/jobService";
import { JOB_CATEGORIES } from "../../constants/jobCategories";
import type { JobRequest } from "../../types/Employer";
import { getApiErrorMessage } from "../../utils/apiError";

const createEmptyJob = (): JobRequest => {
  const openDate = new Date();
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 30);

  const toInputDate = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

  return {
    title: "",
    category: "Other",
    description: "",
    requirements: "",
    location: "",
    salary: 0,
    openDate: toInputDate(openDate),
    endDate: toInputDate(endDate),
  };
};

const CreateJob = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const companyCreated = (location.state as { companyCreated?: boolean } | null)?.companyCreated ?? false;
  const [job, setJob] = useState<JobRequest>(createEmptyJob);
  const [resourceLoading, setResourceLoading] = useState(true);
  const [jobLoaded, setJobLoaded] = useState(false);
  const [companyExists, setCompanyExists] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    companyCreated ? "Company created successfully. You can now post your first job." : ""
  );

  useEffect(() => {
    let active = true;

    const loadResource = async () => {
      try {
        if (id) {
          const editableJob = await getEmployerJobForEdit(id);
          if (active) {
            setJob(editableJob);
            setJobLoaded(true);
          }
        } else {
          await getMyCompany();
          if (active) setCompanyExists(true);
        }
      } catch (requestError) {
        if (active && axios.isAxiosError(requestError) && requestError.response?.status === 404) {
          if (!id) setCompanyExists(false);
          else setError("This job was not found or you do not have permission to edit it.");
        } else if (active) {
          setError(getApiErrorMessage(
            requestError,
            id ? "Unable to load this job for editing." : "Unable to check your company profile."
          ));
        }
      } finally {
        if (active) setResourceLoading(false);
      }
    };

    void loadResource();
    return () => {
      active = false;
    };
  }, [id]);

  const updateField = (field: keyof JobRequest, value: string) => {
    setJob((current) => ({
      ...current,
      [field]: field === "salary" ? Number(value) : value,
    }));
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!job.requirements.trim()) {
      setError("Add the job requirements before publishing.");
      return;
    }
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const request = {
        ...job,
        title: job.title.trim(),
        description: job.description.trim(),
        requirements: job.requirements.trim(),
        location: job.location.trim(),
      };
      if (id) {
        await updateJob(id, request);
        navigate("/jobs", { replace: true, state: { jobUpdated: true } });
      } else {
        await createJob(request);
        setJob(createEmptyJob());
        setSuccess("Job posted successfully. It is now available on the jobs page.");
      }
    } catch (requestError) {
      setError(getApiErrorMessage(
        requestError,
        id ? "Unable to update this job. Please try again." : "Unable to post this job. Please try again."
      ));
    } finally {
      setSaving(false);
    }
  };

  const inputClassName =
    "mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
  const labelClassName = "block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link to="/employer/dashboard" className="text-xl font-bold text-blue-600">JobPortal</Link>
          <Link to="/employer/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Briefcase className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-600">Employer tools</p>
            <h1 className="text-2xl font-bold text-gray-900">{isEditing ? "Edit job" : "Post a job"}</h1>
          </div>
        </div>

        {error && !(isEditing && !jobLoaded) && (
          <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {success && (
          <div role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}{" "}
            <Link to="/jobs" className="font-semibold underline">Browse jobs</Link>
          </div>
        )}

        {resourceLoading ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">
            {isEditing ? "Loading job..." : "Checking company profile..."}
          </div>
        ) : isEditing && !jobLoaded ? (
          <section className="rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">
            <p role="alert" className="text-gray-700">{error || "This job is not available for editing."}</p>
            <Link to="/employer/dashboard" className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700">
              Back to dashboard
            </Link>
          </section>
        ) : !isEditing && !companyExists ? (
          <section className="rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Create your company profile first</h2>
            <p className="mt-2 text-gray-600">Jobs are published under a company. Set up your company profile before posting.</p>
            <Link
              to="/employer/company"
              state={{ returnToJob: true }}
              className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700"
            >
              Create company profile
            </Link>
          </section>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
            <label className={labelClassName}>
              Job title
              <input
                required
                minLength={2}
                maxLength={150}
                value={job.title}
                onChange={(event) => updateField("title", event.target.value)}
                className={inputClassName}
                placeholder="e.g. Frontend Developer"
              />
            </label>
            <label className={labelClassName}>
              Job category
              <select
                required
                value={job.category}
                onChange={(event) => updateField("category", event.target.value)}
                className={inputClassName}
              >
                {JOB_CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className={labelClassName}>
              Job description
              <textarea
                required
                minLength={10}
                maxLength={5000}
                rows={6}
                value={job.description}
                onChange={(event) => updateField("description", event.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                placeholder="Describe the role and responsibilities."
              />
            </label>
            <label className={labelClassName}>
              Requirements
              <textarea
                required
                minLength={2}
                maxLength={3000}
                rows={5}
                value={job.requirements}
                onChange={(event) => updateField("requirements", event.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                placeholder="List the skills, experience, education, and qualifications applicants need."
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                Location
                <input
                  required
                  maxLength={150}
                  value={job.location}
                  onChange={(event) => updateField("location", event.target.value)}
                  className={inputClassName}
                  placeholder="City, country or remote"
                />
              </label>
              <label className={labelClassName}>
                Salary (LKR)
                <input
                  type="number"
                  required
                  min={0}
                  step="0.01"
                  value={job.salary}
                  onChange={(event) => updateField("salary", event.target.value)}
                  className={inputClassName}
                />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                Open date
                <input
                  type="date"
                  required
                  max={job.endDate}
                  value={job.openDate}
                  onChange={(event) => updateField("openDate", event.target.value)}
                  className={inputClassName}
                />
              </label>
              <label className={labelClassName}>
                End date
                <input
                  type="date"
                  required
                  min={job.openDate}
                  value={job.endDate}
                  onChange={(event) => updateField("endDate", event.target.value)}
                  className={inputClassName}
                />
              </label>
            </div>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Link to="/employer/dashboard" className="inline-flex h-12 items-center justify-center rounded-lg border border-gray-300 px-5 font-semibold text-gray-700 hover:bg-gray-50">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="h-12 rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (isEditing ? "Saving changes..." : "Posting job...") : (isEditing ? "Save changes" : "Publish job")}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default CreateJob;
