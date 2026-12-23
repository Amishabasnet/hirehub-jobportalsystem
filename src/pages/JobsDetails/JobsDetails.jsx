import { MapPin, Briefcase, Code, Timer, Heart, ArrowLeft } from "lucide-react";
import jobs from "../../data/jobs.js";
import Navbar from "../../components/Navbar/Navbar";
import JobDetails from "../../components/JobDetails/JobDetails.jsx";
import { Link, useParams } from "react-router-dom";
import Footer from "../../components/Footer/Footer.jsx";
function JobsDetails( ){
    const {id} = useParams();

    const job = jobs.find((item) => item.id === Number(id));

    if (!job) {
        return (
            <>
            <Navbar />
            <div className="job-not-found">
                <h2>Job Not Found</h2>
                <Link to="/jobs">Back to Jobs</Link>
            </div>
            </>
        )
    }
    return (
        <>

        <Navbar />

        <div className="back-to-jobs">
            <Link to="/jobs">
            <ArrowLeft size={16} />
            Back to Jobs</Link>
        </div>

        <div className="job-details-header">
                <div className="company-logo">
                    {jobs.logo}
                </div>

                <div className="job-header-content">
                    <h2>{jobs.title}</h2>
                    <h4>{jobs.company}</h4>

                <button className="saved-jobs">
                    <Heart size={16}/>
                    <p>Saved Jobs</p>
                </button>

                <button className="apply-job">
                    <p>Apply Now</p>
                </button>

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

        </div>

        <JobDetails job={job} />
            

        <Footer />
        </>
    )
}
export default JobsDetails;