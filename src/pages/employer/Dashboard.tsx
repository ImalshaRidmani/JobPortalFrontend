import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Briefcase,
  Building2,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from "lucide-react";

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const jobs = [
    { title: "Senior Frontend Developer", applicants: 48, status: "Active", views: 312 },
    { title: "Product UI/UX Designer", applicants: 31, status: "Active", views: 205 },
    { title: "Backend Engineer", applicants: 22, status: "Paused", views: 144 },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accountType");
    navigate("/login");
  };

  const sidebar = (
    <>
      <Link to="/" className="text-xl font-bold text-blue-600">JobPortal</Link>
      <div className="mt-8 rounded-xl border border-gray-200 p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Building2 className="h-5 w-5" /></div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-900">TechNova Inc.</p>
            <p className="text-xs text-gray-500">Employer account</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 space-y-2">
        <Link to="/employer/dashboard" className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-3 font-semibold text-blue-700">
          <LayoutDashboard className="h-5 w-5" /> Overview
        </Link>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Briefcase className="h-5 w-5" /> My jobs</button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Users className="h-5 w-5" /> Candidates</button>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50"><Building2 className="h-5 w-5" /> Company profile</button>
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
            <p className="hidden font-semibold text-gray-900 sm:block">Good morning, TechNova</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Notifications">
              <Bell className="h-5 w-5" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-bold text-white">TN</div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Hiring overview</h1>
              <p className="mt-1 text-gray-500">Manage openings and find your next great hire.</p>
            </div>
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700">
              <Plus className="h-5 w-5" /> Post a job
            </button>
          </div>

          <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Active jobs", "12", "+2 this month", "text-blue-600", Briefcase],
              ["Total applicants", "248", "+38 this week", "text-violet-600", Users],
              ["Interviews", "18", "5 this week", "text-emerald-600", Users],
              ["Job views", "1.8k", "+12% this month", "text-orange-600", Bell],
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
                <button className="text-sm font-semibold text-blue-600">Manage jobs</button>
              </div>
              <div className="divide-y divide-gray-100">
                {jobs.map((job) => (
                  <div key={job.title} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{job.title}</p>
                      <p className="mt-1 text-sm text-gray-500">{job.applicants} applicants • {job.views} views</p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${job.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>{job.status}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl bg-blue-600 p-6 text-white">
              <p className="text-sm font-semibold text-blue-100">Hiring activity</p>
              <p className="mt-3 text-4xl font-bold">64%</p>
              <p className="mt-2 text-sm text-blue-100">of open roles have new applicants</p>
              <div className="mt-6 grid grid-cols-7 items-end gap-2">
                {[38, 52, 44, 68, 56, 82, 64].map((height, index) => (
                  <div key={index} className="rounded-t bg-white/25" style={{ height: `${height}px` }} />
                ))}
              </div>
              <button className="mt-6 w-full rounded-lg bg-white py-2.5 text-sm font-semibold text-blue-700">View candidate list</button>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
};

export default EmployerDashboard;