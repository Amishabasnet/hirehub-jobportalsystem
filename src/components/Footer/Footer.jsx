import { Briefcase, Mail, MapPin, Phone } from "lucide-react";
import "./Footer.css";

function Footer(){
    return (
        <footer className="footer" id="footer">
            <div className="container">

                <div className="footer-main">
                    

                    <div className="footer-brand">
                        <div className="footer-description">
                            <a href="/" className="footer-logo">
                                <Briefcase size={24}/>
                                <h2>
                                    Hire<span>Hub</span>
                                </h2>
                            </a>

                            <p>Connecting skilled people with exciting career opportunities across Nepal.
                            </p>
                        </div>

                        <div className="footer-contact">
                            <span>
                                <MapPin size={16}/>
                                Kathamandu, Nepal
                            </span>

                            <span>
                                <Mail size={16} />
                                info@hirehub.com
                            </span>

                            <span>
                                <Phone size={16}/>
                                +977 9874563210
                            </span>
                        </div>

                        <div className="footer-links">
                            <h3>Quick Links</h3>

                            <a href="/">Home</a>
                            <a href="/jobs">Find Jobs</a>
                            <a href="/companies">Companies</a>
                            <a href="/about">About Us</a>
                        </div>

                        {/* Job Seekers */}
                        <div className="footer-links">
                            <h3>Job Seekers</h3>

                            <a href="/jobs">Browse Jobs</a>
                            <a href="/saved-jobs">Saved Jobs</a>
                            <a href="/applications">My Applications</a>
                            <a href="/profile">My Profile</a>
                        </div>

                        {/* Employers */}
                        <div className="footer-links">
                            <h3>For Employers</h3>

                            <a href="/register">Create Account</a>
                            <a href="/login">Employer Login</a>
                            <a href="/contact">Contact Us</a>
                        </div>
                    </div>

                        <div className="footer-bottom">
                            <p>
                                &copy; 2026 HireHub. All rights reserved.
                            </p>

                            <div className="footer-bottom-links">
                                <a href="/privacy-policy">Privacy Policy</a>
                                <a href="/terms">Terms & Conditions</a>
                            </div>
                        </div>
                    
                </div>
            </div>
        </footer>
    )
}
export default Footer;