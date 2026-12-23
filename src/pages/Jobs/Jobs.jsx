
import { Search, MapPin } from "lucide-react";

import "./Jobs.css";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";

function Jobs() {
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

                <FilterSidebar />

                <div className="jobs-results">

                </div>
            </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Jobs;
