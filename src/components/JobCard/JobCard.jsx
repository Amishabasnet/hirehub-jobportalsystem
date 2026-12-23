import {
  MapPin,
  Briefcase,
  Wallet,
  Clock,
} from "lucide-react";

import { Link } from "react-router-dom";

import "./JobCard.css";

function JobCard({ job }) {
  return (
    <div className="job-card">

      <div className="job-card-top">

        <div className="company-logo">
          {job.logo}
        </div>

        <span className="job-posted">
          <Clock size={14} />
          {job.posted}
        </span>

      </div>

      <h3>{job.title}</h3>

      <p className="company-name">
        {job.company}
      </p>

      <div className="job-info">

        <span>
          <MapPin size={16} />
          {job.location}
        </span>

        <span>
          <Briefcase size={16} />
          {job.type}
        </span>

      </div>

      <div className="job-salary">
        <Wallet size={17} />
        {job.salary}
      </div>

      <div className="job-card-bottom">

        <span className="job-category">
          {job.category}
        </span>

        <Link to={`/jobs/${job.id}`}>
        View Details
        </Link>

      </div>

    </div>
  );
}

export default JobCard;
