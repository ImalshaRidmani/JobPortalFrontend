import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Building2, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  getMyEmployerApplication,
  submitEmployerApplication,
} from "../../services/employerApplicationService";
import type {
  EmployerApplication,
  EmployerApplicationRequest,
} from "../../types/EmployerApplication";
import { getApiErrorMessage } from "../../utils/apiError";
import { formatDate } from "../../utils/date";

const emptyApplication: EmployerApplicationRequest = {
  companyName: "",
  companyDescription: "",
  companyLocation: "",
  companyWebsite: "",
};

const CompanyApplication = () => {
  const navigate = useNavigate();
  const [details, setDetails] = useState<EmployerApplicationRequest>(emptyApplication);
  const [application, setApplication] = useState<EmployerApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const loadApplication = async () => {
      try {
        const result = await getMyEmployerApplication();
        if (active && result) {
          setApplication(result);
          setDetails({
            companyName: result.companyName,
            companyDescription: result.companyDescription,
            companyLocation: result.companyLocation,
            companyWebsite: result.companyWebsite,
          });
        }
      } catch (requestError) {
        if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load your company application."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadApplication();
    return () => {
      active = false;
    };
  }, []);

  const updateField = (field: keyof EmployerApplicationRequest, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const result = await submitEmployerApplication({
        companyName: details.companyName.trim(),
        companyDescription: details.companyDescription.trim(),
        companyLocation: details.companyLocation.trim(),
        companyWebsite: details.companyWebsite.trim(),
      });
      setApplication(result);
      setSuccess("Company details submitted successfully. An administrator will review your application.");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to submit your company details."));
    } finally {
      setSaving(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accountType");
    navigate("/login", { replace: true });
  };

  const inputClassName =
    "mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
  const labelClassName = "block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="text-xl font-bold text-blue-600">JobPortal</Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-600">Employer setup</p>
            <h1 className="text-2xl font-bold text-gray-900">Company details</h1>
          </div>
        </div>

        {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {success && <p role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</p>}

        {loading ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">
            Loading company application...
          </div>
        ) : (
          <>
            <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-800">
              Your email is verified. Complete these company details for administrator review. You can post jobs after your company is approved.
              {application && (
                <p className="mt-2 font-semibold">
                  Status: {application.status} · Submitted {formatDate(application.submittedAt.slice(0, 10))}
                </p>
              )}
            </div>

            {application && application.status.toLowerCase() !== "pending" ? (
              <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  {application.status.toLowerCase() === "approved" ? "Company approved" : "Application reviewed"}
                </h2>
                <p className="mt-2 text-gray-600">
                  {application.status.toLowerCase() === "approved"
                    ? "Your employer access is approved. Sign in again to open the employer dashboard."
                    : "This application is no longer pending. Contact an administrator if you need help."}
                </p>
                {application.status.toLowerCase() === "approved" && (
                  <button
                    type="button"
                    onClick={logout}
                    className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700"
                  >
                    Sign in again
                  </button>
                )}
              </section>
            ) : (
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
              <label className={labelClassName}>
                Company name
                <input
                  required
                  minLength={2}
                  maxLength={150}
                  value={details.companyName}
                  onChange={(event) => updateField("companyName", event.target.value)}
                  className={inputClassName}
                  autoComplete="organization"
                />
              </label>
              <label className={labelClassName}>
                Company description
                <textarea
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  value={details.companyDescription}
                  onChange={(event) => updateField("companyDescription", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  placeholder="Tell us about your company."
                />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClassName}>
                  Company location
                  <input
                    required
                    maxLength={150}
                    value={details.companyLocation}
                    onChange={(event) => updateField("companyLocation", event.target.value)}
                    className={inputClassName}
                    placeholder="City, country"
                  />
                </label>
                <label className={labelClassName}>
                  Website <span className="font-normal text-gray-500">(optional)</span>
                  <input
                    type="url"
                    maxLength={2048}
                    value={details.companyWebsite}
                    onChange={(event) => updateField("companyWebsite", event.target.value)}
                    className={inputClassName}
                    placeholder="https://example.com"
                  />
                </label>
              </div>
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Link to="/jobs" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 font-semibold text-gray-700 hover:bg-gray-50">
                  <ArrowLeft className="h-4 w-4" /> Browse jobs
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-12 rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Submitting..." : application ? "Update application" : "Submit for review"}
                </button>
              </div>
            </form>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default CompanyApplication;
