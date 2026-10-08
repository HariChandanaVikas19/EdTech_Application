import { Link, useNavigate, useParams } from "react-router-dom";
import BaseURL from "../Axios/AxiosInstance";
import { useAuth } from "../Context/Contextapi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Footer from "../Footer";

const AllCourses = () => {
  let [courses, setCourses] = useState([]);
  let { token } = useAuth();
  let { id } = useParams(); // bootcamp id
  let navigator = useNavigate();

  let role = localStorage.getItem("role");

  let fetchCourse = async () => {
    try {
      let { data } = await BaseURL.get(`/api/v1/course/`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      let courseData = data.data;
      let filteredData = courseData.filter((course) => {
        return course.bootcampId === id;
      });
      setCourses(filteredData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  let deleteCourse = async (courseId) => {
    try {
      await BaseURL.delete(`/api/v1/course/${courseId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      toast.success("Course deleted successfully !!");
      navigator("/all-bootcamps");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="all_courses">
        <Link className="back" to="/all-bootcamps">Back</Link>

        {courses.map((course, index) => {
          return (
            <div
              className="single_course"
              key={course._id}
              style={{ "--i": Math.min(index, 8) }}
            >
              <h2>{course.title}</h2>

              <p>
                <b>Course Duration : </b>
                {course.duration} weeks
              </p>

              <p>
                <b>Course Price : </b>
                {course.price}
              </p>

              <div className="button_container">
                <Link
                  className="view_more"
                  to={`/all-courses/${course._id}`}  // courseId
                  state={course}
                >
                  View More
                </Link>

                {role === "admin" || role === "publisher" ? (
                  <Link className="edit" to={`/edit-course/${course._id}`}>
                    Edit
                  </Link>
                ) : null}

                {role === "admin" || role === "publisher" ? (
                  <Link
                    className="delete"
                    onClick={() => deleteCourse(course._id)}
                  >
                    Delete
                  </Link>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
};

export default AllCourses;

