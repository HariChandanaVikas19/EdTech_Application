import { useEffect, useState } from "react";
import BaseURL from "../Axios/AxiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Context/Contextapi";
import toast from "react-hot-toast";
const EditCourse = () => {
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
    videoUrl: "",
  });
  let { title, description, duration, price, minimumSkill, videoUrl } =
    courseData;
  let handleChange = (e) => {
    let { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value });
  };
  let fetchCourse = async () => {
    try {
      let { data } = await BaseURL.get(`/api/v1/course/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      console.log(data.data);
      let course = data.data;
      setCourseData({
        title: course.title,
        description: course.description,
        duration: course.duration,
        price: course.price,
        minimumSkill: course.minimumSkill,
        videoUrl: course.videoUrl,
        bootcampId: course.bootcampId,
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCourse();
  }, []);
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let payload = {
        ...courseData,
        duration: Number(courseData.duration),
        price: Number(courseData.price),
      };
      await BaseURL.put(`/api/v1/course/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      toast.success("Course Updated Successfully !!");
      navigator(`/all-bootcamps/all-courses/${courseData.bootcampId}`);
      console.log("course updated successfully");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="createBootcampContainer">
      <div className="form">
        <h2>Edit Course</h2>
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
          <input
            type="text"
            name="videoUrl"
            id="videoUrl"
            value={videoUrl}
            onChange={handleChange}
            placeholder="enter the video url"
          />
          <button type="submit">Update Course</button>
        </form>
      </div>
    </div>
  );
};

export default EditCourse;
