import { Link, Navigate } from "react-router-dom";
import { useAuth } from "./Context/Contextapi";
import BaseURL from "./Axios/AxiosInstance";
import { useEffect, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";
import Footer from "./Footer";
const Home = () => {
  let { token } = useAuth();
  let [bootcamp, setBootcamp] = useState([]);
  const [showFull, setShowFull] = useState(false);
  let fetchBootcamps = async () => {
    let { data } = await BaseURL.get("/api/v1/bootcamp", {  
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    console.log(data);
    let finalData = data.data;
    console.log(finalData);
    setBootcamp(finalData);
  };
  useEffect(() => {
    fetchBootcamps();
  }, []);
  useScrollReveal([bootcamp, token]);
  return (
    <div>
      <main className="main_block">
        <div className="main_home">
          <h1 className="main_header">Get Started Digital Learning</h1>
          <p className="main_para">
            Transforming the way you learn. Unlock your potential with immersive
            online courses and hands-on experiences.
          </p>
          {token ? (
            <Link to="/all-bootcamps" className="main_btn">
              Get Started
            </Link>
          ) : (
            <Link to="/login" className="main_btn">
              Get Started
            </Link>
          )}
        </div>
      </main>
      <div className="course_block">
        <h2 className="course_header reveal">Discover our popular courses</h2>
        <p className="course_para reveal" style={{ "--i": 1 }}>
          Explore our popular courses designed to help you learn new skills
          quickly and effective Gain practical knowledge and advance your career
          at your own pace. Join thousands of learners who are achieving their
          goals every day.
        </p>
        {token ? (
          <div className="home_bootcamps">
            {bootcamp.slice(0,3).map((bootcamp, index) => {
              return (
                <div
                  className="home_single_bootcamp reveal"
                  key={bootcamp._id}
                  style={{ "--i": index }}
                >
                  <img src={bootcamp.photo} alt="" />
                  <h2>{bootcamp.name}</h2>
                  {showFull
                    ? bootcamp.description
                    : bootcamp.description.slice(0, 100) + "..."}
                  <button onClick={() => setShowFull(!showFull)} className="show">
                    {showFull ? "Read Less" : "Read More"}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <section className="home_bootcamps_nologin reveal">
            <h1>Please login to see our popular courses .......</h1>
            <Link to="/login">Login</Link>
          </section>
        )}

        {token ? (
          <Link className="viewall" to="/all-bootcamps">
            ViewAll
          </Link>
        ) : (
          ""
        )}
      </div>
      <div className="course_registration reveal">
        <h1>Ready to join?</h1>
        <p>
          Take the next step in your learning journey. Unlock access to
          expert-led courses, hands-on projects, and career-boosting skills.
        </p>
        <button>Registration</button>
      </div>
      <div className="feedback_container">
        <h1 className="reveal">Feedback of successful students from EduTech</h1>
        <div className="feedbacks">
          <section className="feedback reveal" style={{ "--i": 0 }}>
            <p>
              "I joined this platform with little knowledge of programming, but
              the courses are very well-structured. Each topic is explained
              clearly with real-life examples that make learning easy. The doubt
              support and guidance from instructors gave me confidence to keep
              going. I was able to complete projects on my own after finishing
              the modules. Now I feel ready to apply my skills in internships
              and real-world challenges."
            </p>
            <article>
              <img src="../../public/shalini.jpg" alt="" />
              <aside>
                <h2>Shalini Pandey</h2>
                <h3>UI/UX Designer</h3>
              </aside>
            </article>
          </section>
          <section className="feedback reveal" style={{ "--i": 1 }}>
            <p>
              "Learning here has been an amazing experience — everything is
              practical and hands-on. The flexibility to learn at my own pace
              helped me balance studies and practice. The trainers are very
              supportive and always make sure no doubt is left unanswered. I
              especially liked the projects, as they gave me industry-like
              exposure. This platform truly transformed my career goals into
              achievable steps."
            </p>
            <article>
              <img src="../../public/aman.jpg" alt="" />
              <aside>
                <h2>Aman Dattarwal</h2>
                <h3>FullStack Developer</h3>
              </aside>
            </article>
          </section>
          <button className="readmore">Read More</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
