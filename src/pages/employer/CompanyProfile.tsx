import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { ArrowLeft, Building2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  createCompany,
  getMyCompany,
  updateCompany,
} from "../../services/companyService";
import type { CompanyRequest } from "../../types/Employer";
import { getApiErrorMessage } from "../../utils/apiError";

const emptyCompany: CompanyRequest = {
  name: "",
  description: "",
  location: "",
  website: "",
};

const CompanyProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const returnToJob = (location.state as { returnToJob?: boolean } | null)?.returnToJob ?? false;
  const [company, setCompany] = useState<CompanyRequest>(emptyCompany);
  const [companyExists, setCompanyExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const loadCompany = async () => {
      try {
        const data = await getMyCompany();
        if (active) {
          setCompany({
            name: data.name,
            description: data.description,
            location: data.location,
            website: data.website,
          });
          setCompanyExists(true);
        }
      } catch (requestError) {
        if (active && axios.isAxiosError(requestError) && requestError.response?.status === 404) {
          setCompanyExists(false);
        } else if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load your company profile."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCompany();
    return () => {
      active = false;
    };
  }, []);

  const updateField = (field: keyof CompanyRequest, value: string) => {
    setCompany((current) => ({ ...current, [field]: value }));
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    const data = {
      name: company.name.trim(),
      description: company.description.trim(),
      location: company.location.trim(),
      website: company.website.trim(),
    };

    try {
      if (companyExists) {
        await updateCompany(data);
        setSuccess("Company profile updated successfully.");
      } else {
        await createCompany(data);
        setCompanyExists(true);
        if (returnToJob) {
          navigate("/employer/jobs/new", { replace: true, state: { companyCreated: true } });
          return;
        }
        setSuccess("Company created successfully. You can now post a job.");
      }
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to save the company profile."));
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
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-600">Employer setup</p>
            <h1 className="text-2xl font-bold text-gray-900">
              {companyExists ? "Company profile" : "Create your company"}
            </h1>
          </div>
        </div>

        {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {success && (
          <div role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <p>{success}</p>
            {companyExists && (
              <Link to="/employer/jobs/new" className="mt-2 inline-block font-semibold underline">
                Continue to post a job
              </Link>
            )}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">Loading company profile...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
            <p className="text-sm leading-6 text-gray-600">
              Set up your company before posting your first job. Only approved employer accounts can manage company details.
            </p>
            <label className={labelClassName}>
              Company name
              <input
                required
                minLength={2}
                maxLength={150}
                value={company.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={inputClassName}
                autoComplete="organization"
              />
            </label>
            <label className={labelClassName}>
              Company description
              <textarea
                required
                maxLength={2000}
                rows={4}
                value={company.description}
                onChange={(event) => updateField("description", event.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                placeholder="Tell candidates about your company."
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                Location
                <input
                  required
                  maxLength={150}
                  value={company.location}
                  onChange={(event) => updateField("location", event.target.value)}
                  className={inputClassName}
                  placeholder="City, country"
                />
              </label>
              <label className={labelClassName}>
                Website <span className="font-normal text-gray-500">(optional)</span>
                <input
                  type="url"
                  maxLength={2048}
                  value={company.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  className={inputClassName}
                  placeholder="https://example.com"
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
                {saving ? "Saving..." : companyExists ? "Save company profile" : "Create company"}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default CompanyProfile;
