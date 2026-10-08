import { Link, useNavigate } from "react-router-dom";
import BaseURL from "../Axios/AxiosInstance";
import { useAuth } from "../Context/Contextapi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Footer from "../Footer";
import SearchBootcamp from "./SearchBootcamp";

const AllBootcamps = () => {
  const role = localStorage.getItem("role");
  const { token } = useAuth();
  const navigate = useNavigate();

  const [bootcamp, setBootcamp] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFull, setShowFull] = useState(false);
  const fetchBootcamps = async () => {
    try {
      const { data } = await BaseURL.get("/api/v1/bootcamp", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setBootcamp(data.data || []);
    } catch (error) {
      console.error("Error fetching bootcamps:", error);
    }
  };

  useEffect(() => {
    fetchBootcamps();
  }, []);
  const handleSearch = (term) => {
    setSearchTerm(term);
  };
  const filteredBootcamps = bootcamp.filter((b) => {
    if (searchTerm === "") return true;
    return b.name.toLowerCase().startsWith(searchTerm.toLowerCase());
  });
  const deleteBootcamp = async (bootcamp_id) => {
    try {
      await BaseURL.delete(`/api/v1/bootcamp/${bootcamp_id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      toast.success("Bootcamp deleted successfully!!");
      fetchBootcamps();
    } catch (error) {
      console.error(error);
      toast.error("Error deleting bootcamp!");
    }
  };

  return (
    <div className="bootcamp_page">
      <div className="all_bootcamps">
        <SearchBootcamp handleSearch={handleSearch} />
        <div className="back_createButton">
          <Link className="back" to="/">
            Back
          </Link>
          {(role === "admin" || role === "publisher") && (
            <Link to="/create-bootcamp" className="create_bootcamp">
              Create Bootcamp
            </Link>
          )}
        </div>

        <div className="bootcamp">
          {filteredBootcamps.length > 0 ? (
            filteredBootcamps.map((bootcamp, index) => (
              <div
                key={bootcamp._id}
                className="bootcamp_container"
                style={{ "--i": Math.min(index, 8) }}
              >
                <div className="single_bootcamp">
                  <img
                    src={bootcamp.photo}
                    alt={bootcamp.name}
                    className="bootcamp_image"
                  />

                  <h2>{bootcamp.name}</h2>
                  <p>
                    {showFull
                      ? bootcamp.description
                      : `${bootcamp.description.slice(0, 30)}...`}
                    <button
                      onClick={() => setShowFull(!showFull)}
                      className="show"
                    >
                      {showFull ? "Read Less" : "Read More"}
                    </button>
                  </p>

                  <div className="btn_container">
                    <Link
                      to={`/all-bootcamps/all-courses/${bootcamp._id}`}
                      className="view_courses"
                    >
                      View Courses
                    </Link>

                    {(role === "admin" || role === "publisher") && (
                      <>
                        <Link
                          to={`/create-course/${bootcamp._id}`}
                          className="create_course_button"
                        >
                          CreateCourse
                        </Link>
                        <Link
                          to={`/edit-bootcamp/${bootcamp._id}`}
                          className="edit_bootcamp"
                        >
                          Edit
                        </Link>
                        <button
                          className="delete_bootcamp"
                          onClick={() => deleteBootcamp(bootcamp._id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "gray" }}>
              No bootcamps found
            </p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AllBootcamps;
