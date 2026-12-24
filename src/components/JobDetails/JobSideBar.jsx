import { Briefcase, Clock, Code, MapPin, Share, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import jobs from "../../data/jobs";
import "./JobSideBar.css";

function JobSideBar({ job }){

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert("Job link copied!");
        } catch {
            alert("Unable to copy the link!");
        }
    };

    const similarJobs = jobs.filter(
        (item) => item.category === job.category && item.id !== job.id
    ).slice(0, 3);
    return (
        <aside className="job-sidebar">

            <div className="sidebar-card">
                <h3>Job Overview</h3>

                <div className="overview-item">
                    <MapPin />
                    <div>
                        <span>Location</span>
                        <p>{job.location}</p>
                    </div>
                </div>

                <div className="overview-item">
                    <Briefcase />
                    <div>
                        <span>Job Type</span>
                        <p>{job.type}</p>
                    </div>
                </div>

                <div className="overview-item">
                    <Code />
                    <div>
                        <span>Category</span>
                        <p>{job.category}</p>
                    </div>
                </div>

                <div className="overview-item">
                    <Wallet />
                    <div>
                        <span>Salary</span>
                        <p>{job.salary}</p>
                    </div>
                </div>

                <div className="overview-item">
                    <Clock />
                    <div>
                        <span>Posted</span>
                        <p>{job.posted}</p>
                    </div>
                </div>

                <button className="share-job-btn" onClick={handleShare}>
                    <Share size={16}/>
                    Share This Job
                </button>
            </div>


            <div className="sidebar-card similar-jobs">
                <h3>Similar Jobs</h3>

                {similarJobs.length > 0 ? (
                    similarJobs.map((item) => (
                        <div className="similar-job-item" key={item.id}>
                            <div className="similar-job-logo">
                                {item.logo}

                                <div className="similar-job-info">
                                    <Link to={`/jobs/${item.id}`}>{item.title}</Link>
                                    <span>{item.company}</span>
                                    <span>{item.location}</span>
                                </div>
                            </div>
                        </div>
                    ))
                    ) : (
                        <p className="no-similar-jobs">
                            No similar jobs available.
                        </p>
                    )}
            </div>
        </aside>
    )
}
export default JobSideBar;