import { ArrowUpRight, Building, MapPin } from "lucide-react";
import "./TopCompanies.css";

const companies = [
  {
    id: 1,
    name: "Leapfrog Technology",
    location: "Kathmandu",
    industry: "Software Development",
    jobs: "12 Open Jobs",
    logo: "L",
  },
  {
    id: 2,
    name: "Fusemachines",
    location: "Kathmandu",
    industry: "Artificial Intelligence",
    jobs: "8 Open Jobs",
    logo: "F",
  },
  {
    id: 3,
    name: "Deerwalk",
    location: "Kathmandu",
    industry: "Technology",
    jobs: "6 Open Jobs",
    logo: "D",
  },
  {
    id: 4,
    name: "CloudFactory",
    location: "Lalitpur",
    industry: "Data Services",
    jobs: "10 Open Jobs",
    logo: "C",
  },
];

function TopCompanies(){
    return(
        <section className="top-companies">
            <div className="companies-header">
                <h2>Top Companies</h2>
                <p>Trusted companies hiring on HireHub</p>
            </div>

            <div className="companies-grid">
                {companies.map((company) => (
                    <div className="company-card" key={company.id}>
                        <div className="company-card-top">
                            <div className="company-logo">
                                {company.logo}
                            </div>
                            <ArrowUpRight size={20} className="company-arrow"/>
                        </div>

                        <h3>{company.name}</h3>

                        <p className="company-industry">
                            <Building size={16} />
                            {company.industry}
                        </p>

                        <p className="company-location">
                            <MapPin size={16}/>
                            {company.location}
                        </p>

                        <div className="comapny-card-bottom">
                            <span>{company.jobs}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default TopCompanies;