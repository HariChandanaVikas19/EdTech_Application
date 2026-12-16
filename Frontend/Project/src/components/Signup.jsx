// import BaseURL from "./Axios/AxiosInstance";
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "./../../node_modules/react-hot-toast/src/index";
// const Signup = () => {
//   let navigator = useNavigate();
//   const [errors, setErrors] = useState([]);
//   let [userError, setUserError] = useState(null);
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const [touched, setTouched] = useState(false);
//   const { username, email, password, confirmPassword } = formData;
//   const getFirstFieldError = (fieldName) =>
//     errors.find((err) => err.field === fieldName);
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     if (name === "password") {
//       setTouched(!touched);
//     }
//     setErrors(
//       errors.response.data.message === "User already exists" &&
//         errors.response.data.message
//     );
//     // setErrors((prevErrors) => prevErrors.filter((err) => err.field !== name));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = formData;
//       const { data } = await BaseURL.post("api/v1/auth/user", payload);
//       console.log(data);
//       toast.success("Signup sucessfull !!");
//       console.log(errors);
//       toast.success("Check your mail you will get otp");
//       navigator("/verifyotp");
//     } catch (error) {
//       console.log(error);
//       console.log(error.response.data);
//       setUserError(error.response.data);
//       setErrors(error.response?.data?.errors || []);
//     }
//   };
//   let catchUserError = () => {
//     console.log(userError);
//     return userError;
//   };
//   return (
//     <div className="formContainer">
//        <Link to="/" className="back_button">Back</Link>
//       <form className="form" onSubmit={handleSubmit}>
//         <h1 className="heading">Signup</h1>
//         <div className="form-group">
//           <label htmlFor="username">Username</label>
//           <input
//             type="text"
//             name="username"
//             id="username"
//             placeholder="Enter username"
//             value={username}
//             onChange={handleChange}
//           />
//           {getFirstFieldError("username") && (
//             <p style={{ color: "red" }}>
//               {getFirstFieldError("username").message}
//             </p>
//           )}
//         </div>
//         <div className="form-group">
//           <label htmlFor="email">Email</label>
//           <input
//             type="email"
//             name="email"
//             id="email"
//             placeholder="Enter email"
//             value={email}
//             onChange={handleChange}
//           />
//           {getFirstFieldError("email") && (
//             <p style={{ color: "red" }}>
//               {getFirstFieldError("email").message}
//             </p>
//           )}
//           {catchUserError() && <p style={{color:"red"}}>{catchUserError().message}</p>}
//         </div>
//         <div className="form-group">
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             name="password"
//             id="password"
//             placeholder="Enter password"
//             value={password}
//             onChange={handleChange}
//           />
//           {touched === true && (
//             <p style={{ color: "red" }}>
//               Note : Password must have atleast 8 characters,atleast one
//               lowercase alphabet,one uppercase alphabet,one number,one special
//               character
//             </p>
//           )}
//           {getFirstFieldError("password") && (
//             <p style={{ color: "red" }}>
//               {getFirstFieldError("password").message}
//             </p>
//           )}
//         </div>
//         <div className="form-group">
//           <label htmlFor="confirmPassword">Confirm Password</label>
//           <input
//             type="password"
//             name="confirmPassword"
//             id="confirmPassword"
//             placeholder="Enter confirm password"
//             value={confirmPassword}
//             onChange={handleChange}
//           />
//           {getFirstFieldError("confirmPassword") && (
//             <p style={{ color: "red" }}>
//               {getFirstFieldError("confirmPassword").message}
//             </p>
//           )}
//         </div>
//         <div className="form-group">
//           <button type="submit" className="button">
//             Signup
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Signup;
import BaseURL from "./Axios/AxiosInstance";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Signup = () => {
  let navigator = useNavigate();
  const [errors, setErrors] = useState([]);
  let [userError, setUserError] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [touched, setTouched] = useState(false);
  const { username, email, password, confirmPassword } = formData;

  const getFirstFieldError = (fieldName) =>
    errors.find((err) => err.field === fieldName);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "password") {
      setTouched(true);
    }
    // clear the error of the field being edited, and the "User already exists" message
    setErrors((prevErrors) => prevErrors.filter((err) => err.field !== name));
    if (name === "email") {
      setUserError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = formData;
      const { data } = await BaseURL.post("api/v1/auth/user", payload);
      console.log(data);
      toast.success("Signup successful !!");
      toast.success("Check your mail you will get otp");
      navigator("/verifyotp", { state: { email } });
    } catch (error) {
      console.error(error);

      // error.response is undefined when the server can't be reached
      // (CORS block, timeout, server asleep, wrong API URL)
      const responseData = error.response?.data;

      if (responseData) {
        setUserError(responseData);
        setErrors(responseData.errors || []);
      } else {
        setUserError({
          message:
            "Cannot reach the server right now. Please try again in a moment.",
        });
        setErrors([]);
        toast.error(error.message || "Network error");
      }
    }
  };

  return (
    <div className="formContainer">
      <Link to="/" className="back_button">
        Back
      </Link>
      <form className="form" onSubmit={handleSubmit}>
        <h1 className="heading">Signup</h1>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Enter username"
            value={username}
            onChange={handleChange}
          />
          {getFirstFieldError("username") && (
            <p style={{ color: "red" }}>
              {getFirstFieldError("username").message}
            </p>
          )}
        </div>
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
          {getFirstFieldError("email") && (
            <p style={{ color: "red" }}>
              {getFirstFieldError("email").message}
            </p>
          )}
          {userError?.message && (
            <p style={{ color: "red" }}>{userError.message}</p>
          )}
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
          {touched === true && (
            <p style={{ color: "red" }}>
              Note : Password must have atleast 8 characters,atleast one
              lowercase alphabet,one uppercase alphabet,one number,one special
              character
            </p>
          )}
          {getFirstFieldError("password") && (
            <p style={{ color: "red" }}>
              {getFirstFieldError("password").message}
            </p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            placeholder="Enter confirm password"
            value={confirmPassword}
            onChange={handleChange}
          />
          {getFirstFieldError("confirmPassword") && (
            <p style={{ color: "red" }}>
              {getFirstFieldError("confirmPassword").message}
            </p>
          )}
        </div>
        <div className="form-group">
          <button type="submit" className="button">
            Signup
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
