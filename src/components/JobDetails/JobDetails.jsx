import { Check } from "lucide-react";
import "./JobDetails.css";

function JobDetails ({ job }){
    return (
        <div className="job-info">

            <div className="jobDescription">
                <h3>Job Description</h3>

                <p>We are looking for a passionate {job.title} to join {` ${job.company}`} and help us build innovative products. You will work on modern web applications using React and contribute to an amazing user experience.</p>
            </div>

            <div className="key-responsibilities">
                <h3>Key Responsibilities</h3>
                <ul className="keypoints">
                    <span>
                        <Check size={16}/>
                        Develop and maintain responsive web applications.</span>
                    <span>
                        <Check size={16}/>
                        Collaborate with cross-functional terms.</span>
                    <span>
                        <Check size={16}/>
                        Optimize applications for performance.</span>
                    <span>
                        <Check size={16}/>
                        Stay up-to-date with latest frontend technologies.</span>
                </ul>
            </div>

            <div className="job-requirements">
                <h3>Requirements</h3>
                <ul className="requirements">
                    <span>
                        <Check size={16}/>
                        Bachelor's degree in Computer Science or related field.</span>
                    <span>
                        <Check size={16}/>
                        2+ years of experience in React or similar frameworks.</span>
                    <span>
                        <Check size={16}/>
                        Strong knowledge of Javascript, HTML, CSS.
                    </span>
                    <span>
                        <Check size={16}/>
                        Good problem-solving and communication skills.
                    </span>
                </ul>
            </div>
        </div>
    )
}
export default JobDetails;