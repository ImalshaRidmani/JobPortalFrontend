import { useEffect, useState } from "react";
import { Building2, Check, LogOut, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  approveEmployerRequest,
  getPendingEmployerRequests,
  rejectEmployerRequest,
} from "../../services/adminService";
import type { PendingEmployerRequest } from "../../types/Admin";
import { getApiErrorMessage } from "../../utils/apiError";

const EmployerRequests = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<PendingEmployerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    const loadRequests = async () => {
      try {
        const data = await getPendingEmployerRequests();
        if (active) setRequests(data);
      } catch (requestError) {
        if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load employer requests."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRequests();
    return () => {
      active = false;
    };
  }, []);

  const reviewRequest = async (request: PendingEmployerRequest, approve: boolean) => {
    setError("");
    setMessage("");
    setProcessingId(request.id);

    try {
      if (approve) {
        await approveEmployerRequest(request.id);
        setMessage(`${request.name} is approved as an employer.`);
      } else {
        await rejectEmployerRequest(request.id);
        setMessage(`The employer request from ${request.name} was rejected.`);
      }
      setRequests((current) => current.filter((item) => item.id !== request.id));
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to update this employer request."));
    } finally {
      setProcessingId(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accountType");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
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

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-600">Administration</p>
            <h1 className="text-2xl font-bold text-gray-900">Employer requests</h1>
          </div>
        </div>

        {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{message}</p>}

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
            <h2 className="font-bold text-gray-900">Pending approval</h2>
            <p className="mt-1 text-sm text-gray-500">
              Only email-verified employer requests appear here.
            </p>
          </div>

          {loading ? (
            <p className="p-6 text-sm text-gray-500">Loading requests...</p>
          ) : requests.length === 0 ? (
            <p className="p-6 text-sm text-gray-500">There are no employer requests waiting for review.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {requests.map((request) => (
                <li key={request.id} className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">{request.name}</p>
                    <p className="mt-1 truncate text-sm text-gray-500">{request.email}</p>
                    <div className="mt-3 rounded-lg bg-gray-50 p-3 text-sm">
                      <p className="font-semibold text-gray-900">{request.companyName}</p>
                      <p className="mt-1 text-gray-600">{request.companyLocation}</p>
                      <p className="mt-2 whitespace-pre-line text-gray-600">{request.companyDescription}</p>
                      {request.companyWebsite && (
                        <a
                          href={request.companyWebsite}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-block font-medium text-blue-600 hover:underline"
                        >
                          Visit company website
                        </a>
                      )}
                      <p className="mt-2 text-xs text-gray-400">
                        Submitted {new Date(request.submittedAt).toLocaleDateString("en-GB")}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => void reviewRequest(request, false)}
                      disabled={processingId !== null}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      <X className="h-4 w-4" /> Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => void reviewRequest(request, true)}
                      disabled={processingId !== null}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      <Check className="h-4 w-4" /> Approve
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
};

export default EmployerRequests;
