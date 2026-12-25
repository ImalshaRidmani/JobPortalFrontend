import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase, Building2, Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import { register } from "../../services/authService";
import { getApiErrorMessage } from "../../utils/apiError";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"JobSeeker" | "Employer">("JobSeeker");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (!name || !email || !password) {
      setError("Please complete all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await register({ name, email, password, role });
      navigate("/verify-email", { state: { email, role }, replace: true });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to create your account. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-190px)] max-w-5xl items-center gap-10 py-6 md:grid-cols-[0.95fr_1.05fr]">
      <section className="hidden overflow-hidden rounded-3xl bg-slate-950 p-10 text-white md:block">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
          <Briefcase className="h-6 w-6" />
        </div>
        <h1 className="mt-10 text-4xl font-bold leading-tight">
          Create an account for what comes next
        </h1>
        <p className="mt-5 max-w-md leading-7 text-slate-300">
          Find roles that fit your goals or connect with the talent that can
          help your company grow.
        </p>

        <div className="mt-10 space-y-4">
          {["Save and manage your favorite jobs", "Build a profile that stands out", "Track applications in one place"].map(
            (item) => (
              <div key={item} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs">✓</span>
                {item}
              </div>
            )
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Join JobPortal</p>
        <h2 className="mt-2 text-3xl font-bold text-gray-900">Create account</h2>
        <p className="mt-2 text-gray-600">
          Verify your email first. Employers can then complete company details for administrator review.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("JobSeeker")}
              aria-pressed={role === "JobSeeker"}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-semibold transition ${
                role === "JobSeeker"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-300 text-gray-600 hover:border-gray-400"
              }`}
            >
              <User className="h-4 w-4" /> Job seeker
            </button>
            <button
              type="button"
              onClick={() => setRole("Employer")}
              aria-pressed={role === "Employer"}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-semibold transition ${
                role === "Employer"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-300 text-gray-600 hover:border-gray-400"
              }`}
            >
              <Building2 className="h-4 w-4" /> Employer
            </button>
          </div>

          <div>
            <label
              htmlFor="register-name"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Full name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                id="register-name"
                name="name"
                required
                placeholder="Your full name"
                autoComplete="name"
                className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              {role === "Employer" ? "Company email address" : "Email address"}
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                id="register-email"
                name="email"
                type="email"
                required
                placeholder={role === "Employer" ? "you@company.com" : "you@example.com"}
                autoComplete="email"
                className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            {role === "Employer" && (
              <p className="mt-2 text-sm text-gray-500">
                Use a company email address you can verify. Company details are completed after verification.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <div className="relative">
              <LockKeyhole className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="At least 8 characters"
                autoComplete="new-password"
                className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-12 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2 text-sm leading-6 text-gray-600">
            <input required type="checkbox" className="mt-1 h-4 w-4 rounded accent-blue-600" />
            <span>I agree to the Terms of Service and Privacy Policy.</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </p>
      </section>
    </div>
  );
};

export default Register;