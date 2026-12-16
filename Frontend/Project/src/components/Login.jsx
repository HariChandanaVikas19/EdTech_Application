import { useState } from "react";
import BaseURL from "./Axios/AxiosInstance";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "./Context/Contextapi";

const Login = () => {
  let { login } = useAuth();
  let navigator = useNavigate();
  let [formData, setFormData] = useState({ email: "", password: "" });
  let { email, password } = formData;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let { data } = await BaseURL.post("/api/v1/auth/login", formData);
      let { data: profileData } = await BaseURL.get("/api/v1/auth/user", {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      login(data.token, profileData.data.role);
      toast.success("Login Successfull !!");
      navigator("/");
    } catch (error) {
      const res = error.response;
      if (res?.status === 403) {
        toast.error("Please verify your email first");
        navigator("/verifyotp", { state: { email } });
        return;
      }
      toast.error(
        res?.data?.errors?.[0]?.message ||
          res?.data?.message ||
          res?.data?.error ||
          "Login failed. Please try again.",
      );
    }
  };
  return (
    <div className="formContainer">
      <Link to="/" className="back_button">
        Back
      </Link>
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
