import { useState } from "react";
import BaseURL from "../Axios/AxiosInstance";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../Context/Contextapi";
const CreateBootcamp = () => {
  let navigator = useNavigate();
  let { token } = useAuth();
  console.log(token);
  let [data, setData] = useState({
    name: "",
    description: "",
    careers: "Web Development",
    photo:
      "https://cdn.pixabay.com/photo/2024/07/20/17/12/warning-8908707_1280.png",
  });
  let { name, description, careers, photo } = data;
  let handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    let formdata = data;
    await BaseURL.post("/api/v1/bootcamp", formdata, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    toast.success("Bootcamp created successfully");
    navigator("/all-bootcamps");
  };
  return (
    <div className="createBootcampContainer">
      <div className="form">
        <h2>Create BootCamp</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter name here"
            value={name}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Write some description"
            value={description}
            onChange={handleChange}
            required
          />
          <select name="careers" value={careers} onChange={handleChange}>
            <option value="web development">Web Development</option>
            <option value="react development">React Development</option>
            <option value="fullstack development">FullStack Development</option>
            <option value="java development">Java Development</option>
            <option value="python development">Python Development</option>
            <option value="android development">Android Development</option>
            <option value="ux/ui development">UI/UX Development</option>
            <option value="business">Business</option>
            <option value="others">Others</option>
          </select>
          <input
            type="text"
            name="photo"
            placeholder="Image URL"
            value={photo}
            onChange={handleChange}
          />
          <button type="submit">Create BootCamp</button>
        </form>
      </div>
    </div>
  );
};

export default CreateBootcamp;
