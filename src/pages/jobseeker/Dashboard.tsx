import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Bookmark,
  Briefcase,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Search,
  Settings,
  User,
  X,
} from "lucide-react";
import { getCandidateProfile } from "../../services/candidateService";
import { getMyApplications } from "../../services/jobService";
import type { CandidateProfile } from "../../types/CandidateProfile";
import type { MyJobApplication } from "../../types/JobApplication";
import { getApiErrorMessage } from "../../utils/apiError";
import { formatDate } from "../../utils/date";

const Dashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [profileError, setProfileError] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);
  const [applications, setApplications] = useState<MyJobApplication[]>([]);
  const [applicationsError, setApplicationsError] = useState("");
  const [applicationsLoading, setApplicationsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const data = await getCandidateProfile();
        if (active) setProfile(data);
      } catch (requestError) {
        if (active) {
          setProfileError(getApiErrorMessage(requestError, "Unable to load your profile details."));
        }
      } finally {
        if (active) setProfileLoading(false);
      }
    };

    void loadProfile();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadApplications = async () => {
      try {
        const data = await getMyApplications();
        if (active) setApplications(data);
      } catch (requestError) {
        if (active) {
          setApplicationsError(getApiErrorMessage(requestError, "Unable to load your applications."));
        }
      } finally {
        if (active) setApplicationsLoading(false);
      }
    };

    void loadApplications();
    return () => {
      active = false;
    };
  }, []);

  const completedProfileFields = profile
    ? [
        Boolean(profile.name.trim()),
        Boolean(profile.phoneNumber?.trim()),
        Boolean(profile.location?.trim()),
        Boolean(profile.summary?.trim()),
      ]
    : [];
  const profileStrength = completedProfileFields.length
    ? Math.round((completedProfileFields.filter(Boolean).length / completedProfileFields.length) * 100)
    : 0;
  const initials =
    profile?.name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((namePart) => namePart.charAt(0))
      .join("")
      .toUpperCase() || "JS";

  const recentApplications = [...applications]
    .sort((first, second) => Date.parse(second.appliedDate) - Date.parse(first.appliedDate))
    .slice(0, 4);
  const awaitingResponseCount = applications.filter(
    (application) => application.status.toLowerCase() === "applied"
  ).length;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accountType");
    navigate("/login");
  };

  const sidebar = (
    <>
      <Link to="/" className="text-xl font-bold text-blue-600">JobPortal</Link>
      <nav className="mt-10 space-y-2">
        <Link to="/jobseeker/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-3 font-semibold text-blue-700">
          <LayoutDashboard className="h-5 w-5" /> Overview
        </Link>
        <Link to="/jobs" className="flex items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <Search className="h-5 w-5" /> Find jobs
        </Link>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <Briefcase className="h-5 w-5" /> Applications
        </button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <Bookmark className="h-5 w-5" /> Saved jobs
        </button>
        <Link to="/jobseeker/profile" className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <User className="h-5 w-5" /> Profile
        </Link>
      </nav>
      <div className="mt-auto space-y-2">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50">
          <Settings className="h-5 w-5" /> Settings
        </button>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-red-600 hover:bg-red-50">
          <LogOut className="h-5 w-5" /> Log out
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-white p-6 shadow-sm transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <button onClick={() => setMenuOpen(false)} className="absolute right-4 top-4 lg:hidden" aria-label="Close menu">
          <X className="h-5 w-5" />
        </button>
        {sidebar}
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 hover:bg-gray-100 lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm text-gray-500">Job seeker dashboard</p>
              <p className="hidden font-semibold text-gray-900 sm:block">
                {profile ? `Welcome back, ${profile.name}` : "Welcome back"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">{initials}</div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          {profileError && (
            <p role="alert" className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {profileError}
            </p>
          )}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Your career overview</h1>
              <p className="mt-1 text-gray-500">Track applications and discover your next opportunity.</p>
            </div>
            <Link to="/jobs" className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700">
              Browse jobs
            </Link>
          </div>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              [
                "Applications",
                applicationsLoading ? "..." : applicationsError ? "—" : String(applications.length),
                applicationsLoading
                  ? "Loading applications"
                  : applicationsError
                    ? "Unable to load"
                    : `${awaitingResponseCount} awaiting response`,
                "text-blue-600",
                Briefcase,
              ],
              ["Saved jobs", "8", "Ready to apply", "text-violet-600", Bookmark],
              ["Interviews", "2", "Next: Friday", "text-emerald-600", Clock3],
              ["Profile views", "64", "+18% this month", "text-orange-600", User],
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
                <h2 className="font-bold text-gray-900">Recent applications</h2>
                <button className="text-sm font-semibold text-blue-600">View all</button>
              </div>
              {applicationsLoading ? (
                <p className="px-5 py-6 text-sm text-gray-500">Loading your applications...</p>
              ) : applicationsError ? (
                <p role="alert" className="px-5 py-6 text-sm text-red-600">{applicationsError}</p>
              ) : recentApplications.length === 0 ? (
                <div className="px-5 py-6">
                  <p className="text-sm text-gray-500">You haven&apos;t applied to any jobs yet.</p>
                  <Link to="/jobs" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                    Browse jobs <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {recentApplications.map((item) => {
                    const status = item.status.toLowerCase();
                    const statusColor = status === "accepted"
                      ? "bg-green-50 text-green-700"
                      : status === "rejected"
                        ? "bg-red-50 text-red-700"
                        : "bg-blue-50 text-blue-700";

                    return (
                      <div key={item.applicationId} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{item.jobTitle}</p>
                          <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                            <MapPin className="h-4 w-4" />{item.location}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}>{item.status}</span>
                          <span className="text-xs text-gray-400">{formatDate(item.appliedDate.slice(0, 10))}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>

            <article className="rounded-2xl bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold text-cyan-400">Profile strength</p>
              <p className="mt-3 text-4xl font-bold">
                {profileLoading ? "..." : profile ? `${profileStrength}%` : "—"}
              </p>
              <div
                role="progressbar"
                aria-label="Profile completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={profile ? profileStrength : 0}
                className="mt-5 h-2 rounded-full bg-white/10"
              >
                <div className="h-2 rounded-full bg-cyan-400 transition-all" style={{ width: `${profileStrength}%` }} />
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">
                {profileStrength === 100
                  ? "Your profile has all the key details employers need."
                  : "Add your profile details to help employers learn about you."}
              </p>
              <Link to="/jobseeker/profile" className="mt-5 inline-block rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900">
                {profileStrength === 100 ? "View profile" : "Complete profile"}
              </Link>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;