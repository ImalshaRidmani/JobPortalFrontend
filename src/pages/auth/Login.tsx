import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Briefcase, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { login } from "../../services/authService";
import { getUserFromToken } from "../../utils/jwt";
import { getApiErrorMessage } from "../../utils/apiError";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const registration = location.state as {
    email?: string;
    employerSetupRequired?: boolean;
    returnTo?: string;
  } | null;
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(registration?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const response = await login({ email: email.trim(), password });
      localStorage.setItem("token", response.token);
      const user = getUserFromToken(response.token);
      const role = user.role.toLowerCase();
      const accountType = role === "employer"
        ? "employer"
        : role === "employerpending"
          ? "employerpending"
          : role === "admin"
            ? "admin"
            : "jobseeker";
      localStorage.setItem("accountType", accountType);
      const dashboardPath = accountType === "admin"
        ? "/admin/employer-requests"
        : accountType === "employer"
          ? "/employer/dashboard"
          : accountType === "employerpending"
            ? "/employer/company-application"
            : "/jobseeker/dashboard";
      const returnTo = registration?.returnTo;
      const destination = accountType === "jobseeker" &&
        returnTo?.startsWith("/jobs/")
        ? returnTo
        : dashboardPath;
      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to sign in. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-190px)] max-w-5xl items-center gap-10 py-6 md:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden overflow-hidden rounded-3xl bg-slate-950 p-10 text-white md:block">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
          <Briefcase className="h-6 w-6" />
        </div>
        <h1 className="mt-10 text-4xl font-bold leading-tight">
          Welcome back to your next opportunity
        </h1>
        <p className="mt-5 max-w-md leading-7 text-slate-300">
          Sign in to manage applications, discover jobs tailored to you, and
          keep your career moving forward.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-2xl font-bold">10k+</p>
            <p className="mt-1 text-sm text-slate-400">Open positions</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-2xl font-bold">500+</p>
            <p className="mt-1 text-sm text-slate-400">Hiring companies</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Account access
          </p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">Sign in</h2>
          <p className="mt-2 text-gray-600">Enter your details to continue.</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          {registration?.employerSetupRequired && (
            <div role="status" className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
              Your email is verified. Sign in to complete your company details for admin review.
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                Password
              </label>
              <button type="button" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <LockKeyhole className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-12 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-300 accent-blue-600" />
            Keep me signed in
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700">
            Create account
          </Link>
        </p>
      </section>
    </div>
  );
};

export default Login;