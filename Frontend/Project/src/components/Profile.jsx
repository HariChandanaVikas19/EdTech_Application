import { useEffect, useState } from "react";
import BaseURL from "./Axios/AxiosInstance";
// import { useAuth } from "./Context/Contextapi";
import { Link } from "react-router-dom";
import Footer from "./Footer";
const Profile = () => {
  // let {logout} = useAuth();
    let [state,setState] = useState({});
  let userToken = localStorage.getItem("user_token");
  console.log(userToken);
  let fetchingData = async () => {
    let {data} = await BaseURL.get(`/api/v1/auth/user`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
     let profile = data.data;
    console.log(profile);
    setState(profile);
    // localStorage.setItem("role",profile.role);
  };
  useEffect(()=>{
    fetchingData()
  },[]);
  return <div className="profile_page">
    <div className="profile_details">
    <img src="../../public/girluser.webp" alt="" /> <br />
    <span><big>User:</big> {state.username}</span> <br />
    <span><big>Email:</big> {state.email}</span> <br />
    <span><big>Role: </big>{state.role}</span> <br />
    <Link to="/" className="back">Back</Link>
  </div>
  <Footer/>
  </div>
};

export default Profile;
