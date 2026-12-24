
import {
  Target,
  Eye,
  Heart,
  Users,
  Briefcase,
  Search,
  ShieldCheck,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {
  const values = [
    {
      icon: <ShieldCheck size={26} />,
      title: "Trust & Transparency",
      description:
        "We believe job seekers deserve clear, honest and reliable job opportunities.",
    },
    {
      icon: <Users size={26} />,
      title: "Equal Opportunities",
      description:
        "We aim to make career opportunities accessible to people from different backgrounds.",
    },
    {
      icon: <Lightbulb size={26} />,
      title: "Continuous Growth",
      description:
        "We encourage learning, skill development and professional growth.",
    },
    {
      icon: <Heart size={26} />,
      title: "People First",
      description:
        "We put job seekers and employers at the center of everything we do.",
    },
  ];

  const stats = [
    { number: "100+", label: "Job Opportunities" },
    { number: "50+", label: "Companies" },
    { number: "500+", label: "Job Seekers" },
    { number: "10+", label: "Job Categories" },
  ];

  return (
    <>
      <Navbar />

      <main className="about-page">

        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-tag">ABOUT HIREHUB</span>

            <h1>
              Connecting Talent With
              <span> Opportunity</span>
            </h1>

            <p>
              We are here to make finding jobs and hiring talent
              simpler, smarter and more accessible.
            </p>

            <Link to="/jobs" className="about-hero-btn">
              Explore Jobs
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="about-hero-visual">
            <div className="about-visual-card">
              <div className="about-visual-icon">
                <Briefcase size={42} />
              </div>
              <h3>Your Career Starts Here</h3>
              <p>Discover opportunities. Build your future.</p>

              <div className="about-visual-stats">
                <div>
                  <strong>100+</strong>
                  <span>Opportunities</span>
                </div>
                <div>
                  <strong>50+</strong>
                  <span>Companies</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-stats">
          <div className="about-stats-container">
            {stats.map((stat, index) => (
              <div className="about-stat" key={index}>
                <h2>{stat.number}</h2>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-story">
          <div className="about-story-content">
            <span className="section-label">OUR STORY</span>

            <h2>
              Making Career Opportunities
              <span> Accessible to Everyone</span>
            </h2>

            <p>
              HireHub is a job portal concept designed to connect
              job seekers with companies offering career opportunities.
              We bring job listings, search tools and career discovery
              together in one convenient platform.
            </p>

            <p>
              Whether you are a student looking for your first
              internship, a fresh graduate starting your career,
              or an experienced professional exploring new
              opportunities, HireHub aims to make your job search
              easier.
            </p>

            <Link to="/jobs" className="about-text-link">
              Find Opportunities
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="about-story-visual">
            <div className="story-icon story-icon-one">
              <Search size={30} />
            </div>
            <div className="story-icon story-icon-two">
              <Briefcase size={30} />
            </div>
            <div className="story-icon story-icon-three">
              <Users size={30} />
            </div>
            <div className="story-center">
              <h3>HireHub</h3>
              <p>Find Your Next Opportunity</p>
            </div>
          </div>
        </section>

        <section className="about-mission">
          <div className="mission-card">
            <div className="mission-icon">
              <Target size={28} />
            </div>

            <h3>Our Mission</h3>

            <p>
              To simplify the job search process by connecting
              job seekers and employers through an accessible
              and user-friendly platform.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">
              <Eye size={28} />
            </div>

            <h3>Our Vision</h3>

            <p>
              To become a trusted platform where people can
              discover opportunities, develop their careers
              and achieve their professional goals.
            </p>
          </div>
        </section>

        <section className="about-values">
          <div className="about-section-heading">
            <span className="section-label">WHAT WE BELIEVE IN</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that guide our platform and the
              experience we aim to provide.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value, index) => (
              <div className="value-card" key={index}>
                <div className="value-icon">
                  {value.icon}
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-cta">
          <h2>Ready to Take the Next Step?</h2>

          <p>
            Explore opportunities and discover where your
            skills can take you.
          </p>

          <Link to="/jobs" className="about-cta-btn">
            Explore Jobs
            <ArrowRight size={18} />
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;
