import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { resendVerification, verifyEmail } from "../../services/authService";
import { getApiErrorMessage } from "../../utils/apiError";

const VerifyEmail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const registration = location.state as {
    email?: string;
    role?: "JobSeeker" | "Employer";
  } | null;
  const registeredEmail = registration?.email ?? "";
  const [email, setEmail] = useState(registeredEmail);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      await verifyEmail(email.trim(), code);
      navigate("/login", {
        replace: true,
        state: {
          email: email.trim(),
          employerSetupRequired: registration?.role === "Employer",
        },
      });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to verify your email. Check the code and try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");

    try {
      await resendVerification(email.trim());
      setMessage("If your account needs verification, a new code will be sent.");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to resend the verification code. Please try again."));
    }
  };

  return (
    <section className="mx-auto my-12 w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Email verification</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">Check your inbox</h1>
      <p className="mt-2 text-gray-600">Enter the six-digit code sent to your email address.</p>

      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        {message && <div role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>}

        <div>
          <label htmlFor="verification-email" className="mb-2 block text-sm font-semibold text-gray-700">Email address</label>
          <input
            id="verification-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label htmlFor="verification-code" className="mb-2 block text-sm font-semibold text-gray-700">Verification code</label>
          <input
            id="verification-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="000000"
            className="h-12 w-full rounded-lg border border-gray-300 px-4 tracking-[0.4em] outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Verifying..." : "Verify email"}
        </button>
      </form>

      <button type="button" onClick={handleResend} className="mt-5 w-full text-sm font-semibold text-blue-600 hover:text-blue-700">
        Resend verification code
      </button>
      <p className="mt-5 text-center text-sm text-gray-600">
        Already verified? <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-700">Sign in</Link>
      </p>
    </section>
  );
};

export default VerifyEmail;
