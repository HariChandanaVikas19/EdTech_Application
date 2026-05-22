import { Link, useLocation,useParams } from "react-router-dom";
import Footer from "../Footer";

const SingleCourse = () => {
  let { state } = useLocation();
  let { id } = useParams(); // Get bootcamp id
  return (
    <>
      <div className="single_course_container">
         <Link className="back" to={`all-bootcamps/all-courses/${id}`}>Back</Link>
        <div className="single_course_data">
          <h2>{state.title}</h2>

          <p>
            <b>Course Duration : </b>
            {state.duration} weeks
          </p>

          <p>
            <b>Course Price : </b>
            {state.price}
          </p>

          <p>{state.description}</p>

          {/* <video src={state.videoUrl} controls height={200} width={200}></video> */}

          <div className="single_course_button_section">
            <Link to="" className="by_now">Buy Now</Link>
            <Link to="/cart" className="add_to_cart">Add to Cart</Link>
            <Link
              to="/course-video"
              className="visit_the_course"
              state={state}
            >
              Visit the Course
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SingleCourse;

