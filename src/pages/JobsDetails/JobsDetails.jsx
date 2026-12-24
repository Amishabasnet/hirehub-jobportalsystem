
import {
  ArrowLeft,
  Briefcase,
  Code,
  Timer,
  MapPin,
  Bookmark,
  Send,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import jobs from "../../data/jobs.js";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer.jsx";
import JobDetails from "../../components/JobDetails/JobDetails.jsx";

import "./JobsDetails.css";
import JobSideBar from "../../components/JobDetails/JobSideBar.jsx";

function JobsDetails() {
  const { id } = useParams();

  // Find job using URL ID
  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  // If job does not exist
  if (!job) {
    return (
      <>
        <Navbar />

        <div className="job-not-found">
          <h2>Job Not Found</h2>
          <p>The job you are looking for does not exist.</p>

          <Link to="/jobs">
            Back to Jobs
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="job-details">

        {/* Back Navigation */}

        <Link to="/jobs" className="back-to-jobs">
          <ArrowLeft size={16} />
          Back to Jobs
        </Link>

        {/* Job Header */}

        <div className="job-details-header">

          <div className="company-logo">
            {job.logo}
          </div>

          <div className="job-header-content">

            <h2>{job.title}</h2>

            <h4>{job.company}</h4>

            <div className="job-meta">

              <span>
                <MapPin size={16} />
                {job.location}
              </span>

              <span>
                <Briefcase size={16} />
                {job.type}
              </span>

              <span>
                <Code size={16} />
                {job.category}
              </span>

              <span>
                <Timer size={16} />
                {job.posted}
              </span>

            </div>

            <h3 className="job-salary">
              {job.salary}
            </h3>

          </div>

          {/* Action Buttons */}

          <div className="job-header-actions">

            <button className="save-job-btn">
              <Bookmark size={17} />
              Save Job
            </button>

            <button className="apply-job-btn">
              <Send size={17} />
              Apply Now
            </button>

          </div>

        </div>

        {/* Job Description */}

        <div className="job-details-layout">
            <JobDetails job={job} />
            <JobSideBar job={job} />
        </div>

      </div>

      <Footer />
    </>
  );
}

export default JobsDetails;
