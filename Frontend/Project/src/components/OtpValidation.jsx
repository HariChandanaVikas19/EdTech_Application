import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import BaseURL from "./Axios/AxiosInstance";

const OtpValidation = () => {
  const navigator = useNavigate();
  const { state } = useLocation();
  const [formData, setFormData] = useState({
    email: state?.email || "",
    otp: "",
  });
  const [loading, setLoading] = useState(false);
  const { email, otp } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await BaseURL.post("/api/v1/auth/verify", {
        email: email.trim(),
        otp: otp.trim(),
      });
      toast.success("Your email got verified");
      navigator("/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Could not verify. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="formContainer">
      <form className="form" onSubmit={handleSubmit}>
        <h1 className="heading">OtpValidation</h1>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="enter your email"
            value={email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="otp">OTP</label>
          <input
            type="text"
            name="otp"
            id="otp"
            inputMode="numeric"
            maxLength={6}
            placeholder="enter the otp that you got"
            value={otp}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <button className="button" disabled={loading}>
            {loading ? "Checking..." : "Check the otp"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OtpValidation;