import { Check } from "lucide-react";
import "./JobDetails.css";
import jobs from "../../data/jobs";

function JobDetails ({ job }){
    return (
        <div className="job-info">

            <div className="job-description">
                <h3>Job Description</h3>

                <p>We are looking for a passionate {job.title} to join {" "} {job.company} and help us build innovative products. You will work on modern  applications and contribute to an amazing user experience.</p>
            </div>

            <div className="key-responsibilities">
                <h3>Key Responsibilities</h3>

                <ul className="keypoints">
                    {job.responsibilities.map((item, index) => (
                        <li key={index}>
                            <Check size={16} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="job-requirements">
                <h3>Requirements</h3>
                <ul className="requirements">
                    {job.requirements.map((item, index) => (
                        <li key={index}>
                            <Check size={16} />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
export default JobDetails;