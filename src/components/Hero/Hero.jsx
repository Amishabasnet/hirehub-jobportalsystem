import { MapPin, Search } from "lucide-react";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">

                <span className="hero-tag">
                    Find Opportunities Across Nepal
                </span>

                <h1>Find the Right Job.
                    <span>Build Your Future.</span>
                </h1>

                <p className="hero-description">
                    Discover exciting career opportunities, internships and jobs from companies across Nepal.
                </p>

                {/* Job search  */}

                <div className="search-box">

                    <div className="search-field">
                        <Search size={20}/>

                        <input type="text"
                        placeholder="Job title or keyword" />
                    </div>

                    <div className="search-field">
                        <MapPin size={20}/>

                        <select defaultValue="">
                            <option value="" disabled>Select Location</option>
                            <option value="Kathmandu">Kathmandu</option>
                            <option value="Lalitpur">Lalitpur</option>
                            <option value="Bhaktapur">Bhaktapur</option>
                            <option value="Pokhara">Pokhara</option>
                            <option value="Chitwan">Chitwan</option>
                            <option value="Butwal">Butwal</option>
                            <option value="Remote">Remote</option>
                        </select>
                    </div>

                    <button className="search-btn">
                        Search Jobs
                    </button>

                </div>

                <div className="popular-searches">
                    <span>Popular searches:</span>
                    <a href="#jobs">React Developer</a>
                    <a href="#jobs">Quality Assurance</a>
                    <a href="#jobs">UI/UX Designer</a>
                </div>
            </div>
        </section>
    )
}
export default Hero;