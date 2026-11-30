import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaClock,
  FaLaptopHouse,
  FaBookOpen,
  FaHeartbeat,
  FaUsers,
  FaChevronDown,
} from "react-icons/fa";
import useScrollReveal from "../hooks/useScrollReveal";
import Footer from "./Footer";
import "../../src/App.css";
const jobs = [
  {
    id: 1,
    title: "Frontend Developer (React.js)",
    team: "Engineering",
    location: "Bangalore / Remote",
    type: "Full-time",
    experience: "0-2 years",
    description:
      "Build and improve the screens our learners use every day, from bootcamp listings to course pages.",
    skills: ["React.js", "JavaScript (ES6+)", "HTML & CSS", "REST APIs", "Git"],
  },
  {
    id: 2,
    title: "Backend Developer (Node.js)",
    team: "Engineering",
    location: "Bangalore",
    type: "Full-time",
    experience: "1-3 years",
    description:
      "Design secure APIs for bootcamps, courses and user accounts, and keep our platform fast and reliable.",
    skills: ["Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API design"],
  },
  {
    id: 3,
    title: "Course Instructor - Web Development",
    team: "Academics",
    location: "Remote",
    type: "Part-time",
    experience: "2+ years",
    description:
      "Create and teach video lessons that turn beginners into confident web developers.",
    skills: ["Teaching", "HTML, CSS & JavaScript", "React.js", "Communication"],
  },
  {
    id: 4,
    title: "Content Writer - EdTech",
    team: "Content",
    location: "Remote",
    type: "Full-time",
    experience: "0-2 years",
    description:
      "Write clear course descriptions, learning guides and blog posts that help students choose the right path.",
    skills: ["Writing", "Research", "SEO basics", "Attention to detail"],
  },
  {
    id: 5,
    title: "Student Success Associate",
    team: "Support",
    location: "Bangalore",
    type: "Full-time",
    experience: "0-1 years",
    description:
      "Guide learners through enrollment, answer questions and make sure every student feels supported.",
    skills: ["Communication", "Problem solving", "Empathy", "MS Office"],
  },
];

const perks = [
  {
    icon: <FaLaptopHouse />,
    title: "Flexible Work",
    text: "Hybrid and remote options for most roles.",
  },
  {
    icon: <FaBookOpen />,
    title: "Free Learning",
    text: "Full access to every EduTech bootcamp and course.",
  },
  {
    icon: <FaHeartbeat />,
    title: "Health Cover",
    text: "Medical insurance for you and your family.",
  },
  {
    icon: <FaUsers />,
    title: "Great Team",
    text: "Work with people who care about education.",
  },
];

const teams = ["All", ...new Set(jobs.map((job) => job.team))];
const emptyForm = { name: "", email: "", resume: "" };

const Careers = () => {
  const [activeTeam, setActiveTeam] = useState("All");
  const [openJob, setOpenJob] = useState(null);
  const [applyingFor, setApplyingFor] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredJobs =
    activeTeam === "All" ? jobs : jobs.filter((job) => job.team === activeTeam);

  useScrollReveal([activeTeam]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleApply = (e, job) => {
    e.preventDefault();
    const { name, email, resume } = form;
    if (!name.trim() || !email.trim() || !resume.trim()) {
      toast.error("Please fill in all the fields");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success(
      `Thanks ${name.split(" ")[0]}! Your application for ${job.title} was received.`,
    );
    setForm(emptyForm);
    setApplyingFor(null);
  };

  return (
    <div className="page">
      {/* Hero */}
      <section className="page_hero">
        <span className="page_tag">Careers at EduTech</span>
        <h1>Help us shape the future of learning</h1>
        <p>
          We are a team of developers, educators and creators building a
          platform that makes quality education simple and accessible. Come
          build it with us.
        </p>
        <a href="#openings" className="main_btn">
          View Open Roles
        </a>
      </section>

      {/* Perks */}
      <section className="page_section page_section--alt">
        <h2 className="page_heading reveal">Why Work With Us</h2>
        <div className="card_grid card_grid--four">
          {perks.map((perk, index) => (
            <div
              className="info_card reveal"
              key={perk.title}
              style={{ "--i": index }}
            >
              <span className="info_icon">{perk.icon}</span>
              <h3>{perk.title}</h3>
              <p>{perk.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Openings */}
      <section className="page_section" id="openings">
        <h2 className="page_heading reveal">Open Positions</h2>
        <p className="page_subheading reveal" style={{ "--i": 1 }}>
          {filteredJobs.length} {filteredJobs.length === 1 ? "role" : "roles"}{" "}
          open right now
        </p>

        <div className="filter_tabs">
          {teams.map((team) => (
            <button
              key={team}
              className={`filter_tab ${activeTeam === team ? "filter_tab--active" : ""}`}
              onClick={() => {
                setActiveTeam(team);
                setOpenJob(null);
                setApplyingFor(null);
              }}
            >
              {team}
            </button>
          ))}
        </div>

        <div className="job_list">
          {filteredJobs.map((job, index) => {
            const isOpen = openJob === job.id;
            return (
              <article
                className="job_card reveal"
                key={job.id}
                style={{ "--i": index }}
              >
                <button
                  className="job_header"
                  onClick={() => {
                    setOpenJob(isOpen ? null : job.id);
                    setApplyingFor(null);
                  }}
                  aria-expanded={isOpen}
                >
                  <div>
                    <h3>{job.title}</h3>
                    <div className="job_meta">
                      <span>
                        <FaBriefcase /> {job.team}
                      </span>
                      <span>
                        <FaMapMarkerAlt /> {job.location}
                      </span>
                      <span>
                        <FaClock /> {job.type} · {job.experience}
                      </span>
                    </div>
                  </div>
                  <FaChevronDown
                    className={`job_arrow ${isOpen ? "job_arrow--open" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="job_body">
                    <p>{job.description}</p>
                    <h4>Skills we are looking for</h4>
                    <ul className="skill_chips">
                      {job.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>

                    {applyingFor === job.id ? (
                      <form
                        className="apply_form"
                        onSubmit={(e) => handleApply(e, job)}
                      >
                        <input
                          name="name"
                          placeholder="Full name"
                          value={form.name}
                          onChange={handleChange}
                        />
                        <input
                          name="email"
                          type="email"
                          placeholder="Email"
                          value={form.email}
                          onChange={handleChange}
                        />
                        <input
                          name="resume"
                          placeholder="Resume / portfolio link"
                          value={form.resume}
                          onChange={handleChange}
                        />
                        <div className="apply_actions">
                          <button type="submit" className="main_btn">
                            Submit Application
                          </button>
                          <button
                            type="button"
                            className="btn_ghost"
                            onClick={() => setApplyingFor(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        className="main_btn"
                        onClick={() => setApplyingFor(job.id)}
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Hiring process */}
      <section className="page_section page_section--alt">
        <h2 className="page_heading reveal">Our Hiring Process</h2>
        <div className="steps">
          {[
            "Apply Online",
            "Screening Call",
            "Technical / Skill Round",
            "Offer",
          ].map((title, index) => (
            <div className="step reveal" key={title} style={{ "--i": index }}>
              <span className="step_number">{index + 1}</span>
              <h3>{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
