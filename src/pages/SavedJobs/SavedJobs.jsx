
import { useEffect, useState } from "react";
import { Bookmark, MapPin, Briefcase, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./SavedJobs.css";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    setSavedJobs(storedJobs);
  }, []);

  const removeJob = (id) => {
    const updatedJobs = savedJobs.filter((job) => job.id !== id);

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  return (
    <>
      <Navbar />

      <main className="saved-jobs-page">
        <section className="saved-jobs-hero">
          <div className="container">
            <span className="saved-label">
              <Bookmark size={16} />
              Your Collection
            </span>

            <h1>Saved Jobs</h1>

            <p>
              Keep track of opportunities you're interested in
              and apply when you're ready.
            </p>
          </div>
        </section>

        <section className="saved-jobs-content">
          <div className="saved-jobs-container">

            <div className="saved-jobs-heading">
              <div>
                <h2>My Saved Jobs</h2>
                <p>
                  {savedJobs.length} jobs saved
                </p>
              </div>
            </div>

            {savedJobs.length > 0 ? (
              <div className="saved-jobs-list">
                {savedJobs.map((job) => (
                  <div className="saved-job-card" key={job.id}>

                    <div className="saved-job-logo">
                      {job.logo}
                    </div>

                    <div className="saved-job-info">
                      <h3>{job.title}</h3>
                      <p className="saved-company">
                        {job.company}
                      </p>

                      <div className="saved-job-meta">
                        <span>
                          <MapPin size={15} />
                          {job.location}
                        </span>

                        <span>
                          <Briefcase size={15} />
                          {job.type}
                        </span>
                      </div>

                      <p className="saved-job-salary">
                        {job.salary}
                      </p>
                    </div>

                    <div className="saved-job-actions">
                      <button
                        className="remove-saved-btn"
                        onClick={() => removeJob(job.id)}
                        aria-label="Remove saved job"
                      >
                        <Trash2 size={17} />
                      </button>

                      <Link
                        to={`/jobs/${job.id}`}
                        className="saved-details-btn"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </Link>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-saved-jobs">
                <div className="empty-bookmark">
                  <Bookmark size={35} />
                </div>

                <h3>No saved jobs yet</h3>

                <p>
                  You haven't saved any jobs. Explore available
                  opportunities and bookmark jobs you like.
                </p>

                <Link to="/jobs" className="browse-jobs-btn">
                  Browse Jobs
                  <ArrowRight size={17} />
                </Link>
              </div>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default SavedJobs;
