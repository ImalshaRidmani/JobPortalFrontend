import { Link } from "react-router-dom";
import { Briefcase, Building2, SearchCheck, ShieldCheck, Users, Zap } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Users,
      title: "People first",
      text: "We make job searching and hiring clearer, kinder, and more human.",
    },
    {
      icon: ShieldCheck,
      title: "Trust built in",
      text: "Transparent listings and meaningful connections help everyone feel confident.",
    },
    {
      icon: Zap,
      title: "Simple and fast",
      text: "Powerful tools stay easy to use, so great opportunities are never out of reach.",
    },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative -mx-6 mb-10 overflow-hidden rounded-b-3xl bg-slate-950 px-6 py-20 text-white md:px-12 md:py-28">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100">
            About JobPortal
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Work that moves your life forward
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            We connect ambitious people with forward-thinking companies, making
            every step from discovery to interview feel straightforward.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/jobs"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Explore jobs
            </Link>
            <Link
              to="/register"
              className="rounded-lg border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/15"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-widest text-blue-600">Our story</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              A better bridge between talent and opportunity
            </h2>
            <p className="mt-6 leading-7 text-gray-600">
              JobPortal was built around one simple idea: finding the right job
              should not be difficult. We bring relevant roles, helpful details,
              and intuitive search tools together in one place.
            </p>
            <p className="mt-4 leading-7 text-gray-600">
              Whether you are starting out, changing careers, or building a team,
              our platform helps you make confident decisions with less noise.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <SearchCheck className="h-8 w-8 text-blue-600" />
              <p className="mt-8 text-3xl font-bold text-gray-900">Smart</p>
              <p className="mt-1 text-gray-600">job discovery</p>
            </div>
            <div className="mt-8 rounded-2xl bg-slate-900 p-6 text-white">
              <Building2 className="h-8 w-8 text-cyan-400" />
              <p className="mt-8 text-3xl font-bold">Trusted</p>
              <p className="mt-1 text-slate-300">company connections</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-6 text-white">
              <Briefcase className="h-8 w-8 text-cyan-400" />
              <p className="mt-8 text-3xl font-bold">Focused</p>
              <p className="mt-1 text-slate-300">career growth</p>
            </div>
            <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <Users className="h-8 w-8 text-blue-600" />
              <p className="mt-8 text-3xl font-bold text-gray-900">Real</p>
              <p className="mt-1 text-gray-600">people, real impact</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-600">What we believe</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900">Built around better experiences</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="my-12 rounded-3xl bg-blue-600 px-6 py-12 text-center text-white md:px-12">
        <h2 className="text-3xl font-bold">Your next opportunity starts here</h2>
        <p className="mx-auto mt-4 max-w-xl text-blue-100">
          Join JobPortal and take the next step toward work you will be proud to do.
        </p>
        <Link
          to="/register"
          className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
        >
          Get started
        </Link>
      </section>
    </div>
  );
};

export default About;
