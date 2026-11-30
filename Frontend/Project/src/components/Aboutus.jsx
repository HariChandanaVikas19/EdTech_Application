import { Link } from "react-router-dom";
import {
  FaLaptopCode,
  FaLayerGroup,
  FaVideo,
  FaGraduationCap,
  FaUserShield,
  FaSearch,
  FaBullseye,
  FaEye,
} from "react-icons/fa";
import { useAuth } from "./Context/Contextapi";
import useScrollReveal from "../hooks/useScrollReveal";
import Footer from "./Footer";
import "../../src/App.css";
const offerings = [
  {
    icon: <FaLayerGroup />,
    title: "Structured Bootcamps",
    text: "Every bootcamp groups related courses into one clear path, so you always know what to learn next.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Courses for Every Level",
    text: "Each course is tagged Beginner, Intermediate or Advanced, with its duration in weeks, so you can pick what fits you.",
  },
  {
    icon: <FaVideo />,
    title: "Video Lessons",
    text: "Learn at your own pace with course videos you can pause, replay and revisit any time.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Scholarships",
    text: "Courses marked with a scholarship make quality learning affordable for more students.",
  },
  {
    icon: <FaSearch />,
    title: "Quick Search",
    text: "Find the bootcamp you need in seconds with instant search as you type.",
  },
  {
    icon: <FaUserShield />,
    title: "Safe & Secure",
    text: "Email OTP verification and secure login keep your account and progress protected.",
  },
];

const steps = [
  {
    title: "Sign Up",
    text: "Create your free account and verify your email with a one-time password.",
  },
  {
    title: "Explore Bootcamps",
    text: "Browse or search bootcamps and pick a learning path.",
  },
  {
    title: "Choose a Course",
    text: "Compare skill level, duration, price and scholarship availability.",
  },
  {
    title: "Start Learning",
    text: "Watch the lessons and build real skills at your own pace.",
  },
];

const Aboutus = () => {
  const { token } = useAuth();
  useScrollReveal([]);

  return (
    <div className="page">
      {/* Hero */}
      <section className="page_hero">
        <span className="page_tag">About EduTech</span>
        <h1>Learning that fits your goals, your pace and your pocket</h1>
        <p>
          EduTech is an online learning platform that brings bootcamps and
          courses together in one place. Whether you are just starting out or
          leveling up, we help you find the right path and learn it well.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="page_section">
        <div className="mv_grid">
          <article className="mv_card reveal" style={{ "--i": 0 }}>
            <FaBullseye className="mv_icon" />
            <h2>Our Mission</h2>
            <p>
              To make practical, career-focused education simple to find and
              easy to access for every learner, no matter where they start.
            </p>
          </article>
          <article className="mv_card reveal" style={{ "--i": 1 }}>
            <FaEye className="mv_icon" />
            <h2>Our Vision</h2>
            <p>
              A world where anyone with the will to learn can build job-ready
              skills through structured, affordable and flexible learning.
            </p>
          </article>
        </div>
      </section>

      {/* What we offer */}
      <section className="page_section page_section--alt">
        <h2 className="page_heading reveal">What We Offer</h2>
        <p className="page_subheading reveal" style={{ "--i": 1 }}>
          Everything you need to go from curious to confident.
        </p>
        <div className="card_grid">
          {offerings.map((item, index) => (
            <div
              className="info_card reveal"
              key={item.title}
              style={{ "--i": index % 3 }}
            >
              <span className="info_icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="page_section">
        <h2 className="page_heading reveal">How EduTech Works</h2>
        <p className="page_subheading reveal" style={{ "--i": 1 }}>
          Four simple steps to start your learning journey.
        </p>
        <div className="steps">
          {steps.map((step, index) => (
            <div
              className="step reveal"
              key={step.title}
              style={{ "--i": index }}
            >
              <span className="step_number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="page_cta reveal">
        <h2>Ready to start learning?</h2>
        <p>
          Join EduTech today and explore bootcamps built to grow your skills.
        </p>
        {token ? (
          <Link to="/all-bootcamps" className="main_btn">
            Explore Bootcamps
          </Link>
        ) : (
          <Link to="/signup" className="main_btn">
            Join Now
          </Link>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Aboutus;
