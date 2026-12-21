import { Briefcase, Menu } from "lucide-react";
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
                    <a href="/" className="active">Home</a>
                    <a href="#jobs">Find Jobs</a>
                    <a href="#companies">Companies</a>
                    <a href="#footer">About Us</a>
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