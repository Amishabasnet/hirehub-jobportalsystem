
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Briefcase,
  Code,
  Timer,
  MapPin,
  Bookmark,
  Send,
  Check,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import jobs from "../../data/jobs.js";
import Navbar from "../../components/Navbar/Navbar";
import JobDetails from "../../components/JobDetails/JobDetails.jsx";
import JobSideBar from "../../components/JobDetails/JobSideBar.jsx";
import "./JobsDetails.css";

function JobsDetails() {
  const { id } = useParams();

  const job = jobs.find((item) => item.id === Number(id));

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!job) return;

    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    setIsSaved(savedJobs.some((item) => item.id === job.id));
  }, [job]);

  const handleSaveJob = () => {
    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    let updatedJobs;

    if (isSaved) {
      updatedJobs = savedJobs.filter(
        (item) => item.id !== job.id
      );
    } else {
      updatedJobs = [...savedJobs, job];
    }

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );

    setIsSaved(!isSaved);
  };

  if (!job) {
    return (
      <>
        <Navbar />
        <div className="job-not-found">
          <h2>Job Not Found</h2>
          <p>The job you are looking for does not exist.</p>
          <Link to="/jobs">Back to Jobs</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="job-details">

        <Link to="/jobs" className="back-to-jobs">
          <ArrowLeft size={16} />
          Back to Jobs
        </Link>

        <div className="job-details-header">

          <div className="company-logo">
            {job.logo}
          </div>

          <div className="job-header-content">
            <h2>{job.title}</h2>
            <h4>{job.company}</h4>

            <div className="job-meta">
              <span><MapPin size={16} />{job.location}</span>
              <span><Briefcase size={16} />{job.type}</span>
              <span><Code size={16} />{job.category}</span>
              <span><Timer size={16} />{job.posted}</span>
            </div>

            <h3 className="job-salary">{job.salary}</h3>
          </div>

          <div className="job-header-actions">

            <button
              className={`save-job-btn ${isSaved ? "saved" : ""}`}
              onClick={handleSaveJob}
            >
              {isSaved ? (
                <Check size={17} />
              ) : (
                <Bookmark size={17} />
              )}

              {isSaved ? "Saved" : "Save Job"}
            </button>

            <button
              className="apply-job-btn"
              onClick={() => alert("Application feature coming soon!")}
            >
              <Send size={17} />
              Apply Now
            </button>

          </div>
        </div>

        <div className="job-details-layout">
          <JobDetails job={job} />
          <JobSideBar job={job}/>
        </div>

      </div>
    </>
  );
}

export default JobsDetails;
