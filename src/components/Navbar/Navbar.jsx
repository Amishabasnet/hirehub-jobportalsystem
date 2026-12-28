import { Briefcase, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                <a href="/" className="logo">
                <Briefcase size={24} />
                <h2>Hire<span>Hub</span></h2>
                </a>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/jobs">Find Jobs</Link>
                    <Link to="/saved-jobs">
                    Saved Jobs</Link>
                    <Link to="/companies">Company</Link>
                    <Link to="/about">About Us</Link>
                </div>

                <div className="nav-button">
                    <button className="login-btn">Login</button>
                    <button className="register-btn">Register</button>
                </div>

                <button className="mobile-menu" aria-label="Open menu">
                    <Menu size={25} />
                </button>
            </div>
        </nav>
    );
}
export default Navbar;