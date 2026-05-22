import { useState } from "react"
import { useNavigate } from "react-router-dom";
import toast from "./../../node_modules/react-hot-toast/src/index";
import BaseURL from "./Axios/AxiosInstance";
const OtpValidation = () => {
    let navigator = useNavigate();
    let [formData,setFormData] = useState({
        email:"",
        otp:""
    });
    let {email,otp} = formData;
    let handleChange = (e)=>{
        let {name,value} = e.target;
        setFormData({...formData,[name]:value});
    };
    let handleSubmit = async(e)=>{
        e.preventDefault();
        let payload = formData;
        await BaseURL.post("/api/v1/auth/verify",payload);
        toast.success("Your email got verified")
        navigator("/login")
    }
  return (
    <div className="formContainer">
      <form className="form" onSubmit={handleSubmit}>
         <h1 className="heading">OtpValidation</h1>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" placeholder="enter your email" value={email} onChange={handleChange} />
        </div>
        <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input type="text" name="otp" id="otp" placeholder="enter the otp that you got" value={otp} onChange={handleChange} />
        </div>
        <div className="form-group">
            <button className="button">Check the otp</button>
        </div>
      </form>
      </div>
  )
}

export default OtpValidation