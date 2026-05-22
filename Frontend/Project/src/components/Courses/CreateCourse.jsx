import { useState } from "react";
import BaseURL from "../Axios/AxiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Context/Contextapi";
import toast from "react-hot-toast";
const CreateCourse = () => {
  let { id } = useParams();
  console.log(id);
  let { token } = useAuth();
  let navigator = useNavigate();
  let [courseData, setCourseData] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    minimumSkill: "",
    videoUrl : "",
  });
  let { title, description, duration, price, minimumSkill,videoUrl  } = courseData;
  let handleChange = (e) => {
    let { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value });
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let payload = {
        ...courseData,
        bootcampId: id,
        duration: Number(courseData.duration),
        price: Number(courseData.price),
      };
      await BaseURL.post(`/api/v1/course`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      toast.success("Course Created Successfully !!");
      navigator("/all-bootcamps");

      console.log("course created successfully");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="createBootcampContainer">
      <div className="form">
        <h2>Create Course</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Enter course title here"
            value={title}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Write some description"
            value={description}
            onChange={handleChange}
          />
          <input
            type="text"
            name="duration"
            id="duration"
            placeholder="enter the duration in terms of weeks"
            value={duration}
            onChange={handleChange}
          />
          <input
            type="text"
            name="price"
            id="price"
            placeholder="enter course price"
            value={price}
            onChange={handleChange}
          />
          <select
            name="minimumSkill"
            id="minimumSkill"
            value={minimumSkill}
            onChange={handleChange}
          >
            <option value="select"></option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <input type="text" name="videoUrl" id="videoUrl" value={videoUrl} onChange={handleChange} placeholder="enter the video url"/>
          <button type="submit">Create Course</button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
