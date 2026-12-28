import { ArrowRight, Briefcase, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";
import jobs from "../../data/jobs";
import "../CompanyCard.css";

function CompanyCard({ company }){
    const companyJobs = jobs.filter(
        (job) => job.company === company.name
    );
    return (
        <div className="company-card">

            <div className="company-card-top">
                <div className="company-logo">
                    {company.logo}
                </div>

                <span className="company-industry">
                    {company.industry}
                </span>

                <h3>{company.name}</h3>

                <p className="company-description">
                    {company.description}
                </p>

                <div className="company-info">
                    <span>
                        <MapPin size={16} />
                        {company.location}
                    </span>

                    <span>
                        <User size={16} />
                        {company.size}
                    </span>
                </div>

                <div className="company-card-bottom">
                    <span className="company-job-count">
                        <Briefcase size={16}/>
                        {companyJobs.length} Open Jobs
                    </span>

                    <Link to={`/companies/${company.id}`} className="companies-view-btn">
                    View Button 
                    <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default CompanyCard;