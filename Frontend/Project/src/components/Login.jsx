import {useState } from "react";
import BaseURL from "./Axios/AxiosInstance";
import { Link, useNavigate } from "react-router-dom";
import toast from "./../../node_modules/react-hot-toast/src/index";
import { useAuth } from "./Context/Contextapi";
const Login = () => {
  let [state,setState] = useState(null);
  let {login} = useAuth();
  console.log(login);
  let navigator = useNavigate();
  let [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  let { email, password } = formData;
  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    let payload = formData;
    let { data } = await BaseURL.post("/api/v1/auth/login", payload);
    console.log(data);
    localStorage.setItem("user_token", data.token);
    let {data:profileData} = await BaseURL.get(`/api/v1/auth/user`, {
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    });
     let profile = profileData.data;
    console.log(profile);
    setState(profile.role);
    console.log(profile.role);
    login(data.token,profile.role);
    toast.success("Login Successfull !!");
    console.log("login successfull!!!");
    navigator("/");
  };
  return (
    <div className="formContainer">
      <Link to="/" className="back_button">Back</Link>
      <form className="form" onSubmit={handleSubmit}>
        <h1 className="heading">Login</h1>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter email"
            value={email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter password"
            value={password}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <button type="submit" className="button">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
