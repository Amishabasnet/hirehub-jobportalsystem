
import { Search, MapPin } from "lucide-react";

import "./Jobs.css";
import jobs from "../../data/jobs";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import JobResult from "../../components/JobsResult/JobsResult";
import { useState } from "react";

function Jobs() {

    const [searchTerm, setSearchTerm] = useState("");

    const [filters, setFilters] = useState({
        jobType: [],
        location: [],
        category: [],
    });

    const filteredJobs = jobs.filter((job) => {
        const search = searchTerm.toLowerCase();

        const matchesSearch = 
        job.title.toLowerCase().includes(search) ||
        job.company.toLowerCase().includes(search) ||
        job.location.toLowerCase().includes(search) ||
        job.category.toLowerCase().includes(search);


        const matchesJobType = filters.jobType.length === 0 || filters.jobType.includes(job.type);

        const matchesLocation = filters.location.length === 0 || filters.location.includes(job.location);

        const matchesCategory = filters.category.length === 0 || filters.category.includes(job.category);

        return (
            matchesSearch &&
            matchesJobType &&
            matchesLocation &&
            matchesCategory
        );
    });
  return (
    <>
      <Navbar />

      <main className="jobs-page">

        {/* Jobs Hero */}
        <section className="jobs-hero">
          <div className="container">
            <h1>Find Your Dream Job</h1>

            <p>
              Explore thousands of job opportunities
              and take the next step in your career.
            </p>

            <div className="jobs-search">
              <div className="jobs-search-field">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Search job title or keyword"
                />
              </div>

              <div className="jobs-search-field">
                <MapPin size={20} />
                <select defaultValue="">
                  <option value="" disabled>
                    Select Location
                  </option>
                  <option>Kathmandu</option>
                  <option>Lalitpur</option>
                  <option>Bhaktapur</option>
                  <option>Pokhara</option>
                  <option>Remote</option>
                </select>
              </div>

              <button className="jobs-search-btn">
                Search Jobs
              </button>

            </div>
          </div>
        </section>

        <section className="jobs-content">
            <div className="jobs-layout">

                <FilterSidebar 
                filters={filters}
                setFilters={setFilters}/>

                

                <div className="jobs-results">
                    <JobResult 
                        jobs={filteredJobs}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />
                </div>
            </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Jobs;
