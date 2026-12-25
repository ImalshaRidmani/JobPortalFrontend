import { useState } from "react";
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

const Dashboard = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const applications = [
    { role: "Frontend Developer", company: "TechNova", location: "Remote", status: "In review", date: "Dec 22" },
    { role: "UI/UX Designer", company: "Pixel Studio", location: "Colombo", status: "Interview", date: "Dec 19" },
    { role: "React Developer", company: "CloudWorks", location: "Kandy", status: "Applied", date: "Dec 16" },
  ];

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
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900">
          <User className="h-5 w-5" /> Profile
        </button>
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
          <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 hover:bg-gray-100 lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm text-gray-500">Job seeker dashboard</p>
            <p className="hidden font-semibold text-gray-900 sm:block">Welcome back</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100" aria-label="Notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">JS</div>
          </div>
        </header>

        <main className="p-4 md:p-8">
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
              ["Applications", "12", "3 in review", "text-blue-600", Briefcase],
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
              <div className="divide-y divide-gray-100">
                {applications.map((item) => (
                  <div key={item.role} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{item.role}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        {item.company}<span>•</span><MapPin className="h-4 w-4" />{item.location}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{item.status}</span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-2xl bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold text-cyan-400">Profile strength</p>
              <p className="mt-3 text-4xl font-bold">78%</p>
              <div className="mt-5 h-2 rounded-full bg-white/10">
                <div className="h-2 w-[78%] rounded-full bg-cyan-400" />
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">Add your portfolio and work experience to increase visibility.</p>
              <button className="mt-5 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900">Complete profile</button>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;