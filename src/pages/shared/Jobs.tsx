import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import JobGrid from "../../components/jobs/JobGrid";
import JobSkeleton from "../../components/jobs/JobSkeleton";
import EmptyJobs from "../../components/jobs/EmptyJobs";
import { getJobs } from "../../services/jobService";
import { JOB_CATEGORIES } from "../../constants/jobCategories";
import type { Job } from "../../types/Job";
import { getApiErrorMessage } from "../../utils/apiError";

const Jobs = () => {
  const location = useLocation();
  const jobUpdated = (location.state as { jobUpdated?: boolean } | null)?.jobUpdated ?? false;
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    let active = true;

    const fetchJobs = async () => {
      try {
        const data = await getJobs();
        if (active) setJobs(data);
      } catch (requestError) {
        if (active) {
          setError(getApiErrorMessage(requestError, "Unable to load jobs. Please try again later."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchJobs();
    return () => {
      active = false;
    };
  }, []);

  const filteredJobs = selectedCategory
    ? jobs.filter((job) => job.category === selectedCategory)
    : jobs;

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <JobSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return <p role="alert" className="py-8 text-center text-red-600">{error}</p>;
  }

  if (jobs.length === 0) {
    return (
      <>
        {jobUpdated && (
          <p role="status" className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            Job updated successfully. Jobs outside their open date range are not shown publicly.
          </p>
        )}
        <EmptyJobs />
      </>
    );
  }

  return (
    <>
      {jobUpdated && (
        <p role="status" className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Job updated successfully. The job cards are up to date.
        </p>
      )}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="job-category" className="text-sm font-semibold text-gray-700">
          Filter by category
        </label>
        <select
          id="job-category"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:max-w-xs"
        >
          <option value="">All categories</option>
          {JOB_CATEGORIES.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      {filteredJobs.length > 0 ? (
        <JobGrid jobs={filteredJobs} />
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-10 text-center">
          <p className="text-gray-600">No jobs found in this category.</p>
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            className="mt-3 font-semibold text-blue-600 hover:text-blue-700"
          >
            Show all categories
          </button>
        </div>
      )}
    </>
  );
};

export default Jobs;