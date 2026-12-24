
import { useState } from "react";
import { Search, MapPin } from "lucide-react";

import "./Jobs.css";

import jobs from "../../data/jobs";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import JobResult from "../../components/JobsResult/JobsResult";

function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState({
    jobType: [],
    location: [],
    category: [],
  });

  // Filter jobs based on search and selected filters
  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      job.category.toLowerCase().includes(search);

    const matchesJobType =
      filters.jobType.length === 0 ||
      filters.jobType.includes(job.type);

    const matchesLocation =
      filters.location.length === 0 ||
      filters.location.includes(job.location);

    const matchesCategory =
      filters.category.length === 0 ||
      filters.category.includes(job.category);

    return (
      matchesSearch &&
      matchesJobType &&
      matchesLocation &&
      matchesCategory
    );
  });

  // Handle location selection
  const handleLocationChange = (e) => {
    const selectedLocation = e.target.value;

    setFilters((prev) => ({
      ...prev,
      location: selectedLocation ? [selectedLocation] : [],
    }));
  };

  // Clear search and filters
  const clearAll = () => {
    setSearchTerm("");

    setFilters({
      jobType: [],
      location: [],
      category: [],
    });
  };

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

            {/* Search Bar */}
            <div className="jobs-search">

              <div className="jobs-search-field">
                <Search size={20} />

                <input
                  type="text"
                  placeholder="Search job title or keyword"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="jobs-search-field">
                <MapPin size={20} />

                <select
                  value={filters.location[0] || ""}
                  onChange={handleLocationChange}
                >
                  <option value="">All Locations</option>
                  <option value="Kathmandu">Kathmandu</option>
                  <option value="Lalitpur">Lalitpur</option>
                  <option value="Bhaktapur">Bhaktapur</option>
                  <option value="Pokhara">Pokhara</option>
                  <option value="Chitwan">Chitwan</option>
                </select>
              </div>

              <button
                className="jobs-search-btn"
                onClick={() =>
                  document
                    .querySelector(".jobs-content")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Search Jobs
              </button>

            </div>
          </div>
        </section>

        {/* Jobs Content */}
        <section className="jobs-content">

          <div className="jobs-layout">

            {/* Filter Sidebar */}
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
            />

            {/* Job Results */}
            <div className="jobs-results">

              <JobResult
                jobs={filteredJobs}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                clearAll={clearAll}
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
