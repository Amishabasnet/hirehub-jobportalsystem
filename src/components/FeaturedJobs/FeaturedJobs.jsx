import jobs from "../../data/jobs.js";
import JobCard from "../JobCard/JobCard";
import "./FeaturedJobs.css";

function FeaturedJobs() {
  return (
    <section className="featured-jobs" id="jobs">
      <div className="container">

        {/* Section Header */}
        <div className="featured-header">
          <div>
            <span className="section-subtitle">
              EXPLORE OPPORTUNITIES
            </span>

            <h2>Featured Jobs</h2>

            <p>
              Discover exciting opportunities from companies
              across Nepal.
            </p>
          </div>

          <a href="/jobs" className="view-all-btn">
            View All Jobs →
          </a>
        </div>

        {/* Job Cards */}
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedJobs;
