import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, LayoutDashboard, UserRound } from "lucide-react";
import {
  getCandidateProfile,
  updateCandidateProfile,
} from "../../services/candidateService";
import { getApiErrorMessage } from "../../utils/apiError";

interface ProfileForm {
  name: string;
  email: string;
  phoneNumber: string;
  location: string;
  headline: string;
  summary: string;
  skills: string;
  yearsOfExperience: string;
  profileComplete: boolean;
}

const emptyProfile: ProfileForm = {
  name: "",
  email: "",
  phoneNumber: "",
  location: "",
  headline: "",
  summary: "",
  skills: "",
  yearsOfExperience: "0",
  profileComplete: false,
};

const Profile = () => {
  const [profile, setProfile] = useState<ProfileForm>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const data = await getCandidateProfile();
        if (active) {
          setProfile({
            name: data.name,
            email: data.email,
            phoneNumber: data.phoneNumber ?? "",
            location: data.location ?? "",
            headline: data.headline ?? "",
            summary: data.summary ?? "",
            skills: data.skills ?? "",
            yearsOfExperience: String(data.yearsOfExperience ?? 0),
            profileComplete: data.profileComplete,
          });
        }
      } catch (requestError) {
        if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load your profile. Please sign in and try again."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const result = await updateCandidateProfile({
        name: profile.name.trim(),
        phoneNumber: profile.phoneNumber.trim(),
        location: profile.location.trim(),
        headline: profile.headline.trim(),
        summary: profile.summary.trim(),
        skills: profile.skills.trim(),
        yearsOfExperience: Number(profile.yearsOfExperience),
      });
      setProfile((current) => ({
        ...current,
        profileComplete: result.profileComplete,
      }));
      setSuccess("Profile saved successfully.");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to save your profile. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: keyof ProfileForm, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setSuccess("");
  };

  const inputClassName =
    "mt-2 h-12 w-full rounded-lg border border-gray-300 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
  const labelClassName = "block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/jobseeker/dashboard" className="text-xl font-bold text-blue-600">
            JobPortal
          </Link>
          <Link
            to="/jobseeker/dashboard"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to dashboard</span>
            <span className="sm:hidden">Dashboard</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">Job seeker account</p>
            <h1 className="mt-1 text-3xl font-bold text-gray-900">Your profile</h1>
            <p className="mt-2 text-gray-600">
              Share your experience and skills with potential employers.
            </p>
          </div>
          {profile.profileComplete && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-semibold text-green-700">
              <CheckCircle2 className="h-4 w-4" />
              Profile complete
            </span>
          )}
        </div>

        {error && (
          <div role="alert" className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-500">
            Loading your profile...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <UserRound className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Personal information</h2>
                  <p className="text-sm text-gray-500">How employers can reach you.</p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className={labelClassName}>
                  Full name
                  <input
                    required
                    maxLength={100}
                    minLength={2}
                    value={profile.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    className={inputClassName}
                    autoComplete="name"
                  />
                </label>
                <label className={labelClassName}>
                  Email address
                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                    className={`${inputClassName} cursor-not-allowed bg-gray-50 text-gray-500`}
                    autoComplete="email"
                  />
                </label>
                <label className={labelClassName}>
                  Phone number
                  <input
                    type="tel"
                    required
                    maxLength={30}
                    value={profile.phoneNumber}
                    onChange={(event) => updateField("phoneNumber", event.target.value)}
                    className={inputClassName}
                    autoComplete="tel"
                    placeholder="+94 77 123 4567"
                  />
                </label>
                <label className={labelClassName}>
                  Location
                  <input
                    required
                    maxLength={150}
                    value={profile.location}
                    onChange={(event) => updateField("location", event.target.value)}
                    className={inputClassName}
                    autoComplete="address-level2"
                    placeholder="City, country"
                  />
                </label>
                <label className={`${labelClassName} sm:col-span-2`}>
                  Professional headline
                  <input
                    maxLength={150}
                    value={profile.headline}
                    onChange={(event) => updateField("headline", event.target.value)}
                    className={inputClassName}
                    placeholder="e.g. Frontend developer specializing in React"
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <h2 className="font-bold text-gray-900">Professional background</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Help employers understand what you bring to the role.
                </p>
              </div>

              <div className="space-y-5">
                <label className={labelClassName}>
                  Professional summary
                  <textarea
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={5}
                    value={profile.summary}
                    onChange={(event) => updateField("summary", event.target.value)}
                    className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    placeholder="Describe your experience, strengths, and the work you are looking for."
                  />
                </label>
                <label className={labelClassName}>
                  Skills
                  <textarea
                    maxLength={1000}
                    rows={3}
                    value={profile.skills}
                    onChange={(event) => updateField("skills", event.target.value)}
                    className="mt-2 w-full rounded-lg border border-gray-300 p-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    placeholder="e.g. React, TypeScript, communication"
                  />
                  <span className="mt-1 block font-normal text-gray-500">
                    Separate skills with commas.
                  </span>
                </label>
                <label className={`${labelClassName} max-w-xs`}>
                  Years of experience
                  <input
                    type="number"
                    min={0}
                    max={80}
                    step={1}
                    required
                    value={profile.yearsOfExperience}
                    onChange={(event) => updateField("yearsOfExperience", event.target.value)}
                    className={inputClassName}
                  />
                </label>
              </div>
            </section>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Link
                to="/jobseeker/dashboard"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="h-12 rounded-lg bg-blue-600 px-6 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving profile..." : "Save profile"}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default Profile;
