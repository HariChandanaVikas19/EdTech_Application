import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import Signup from "../components/Signup";
import Login from "../components/Login";
import Notfound from "../components/Notfound";
import AllBootcamps from "../components/bootcamps/AllBootcamps";
import CreateBootcamp from "../components/bootcamps/CreateBootcamp";
import OtpValidation from "../components/OtpValidation";
import Profile from "../components/Profile";
import PrivateRouter from "./PrivateRouter";
import AllCourses from "../components/Courses/AllCourses";
import EditBootcamp from "../components/bootcamps/EditBootcamp";
import CreateCourse from "../components/Courses/CreateCourse";
import SingleCourse from "../components/Courses/SingleCourse";
import EditCourse from "../components/Courses/EditCourse";
import Navbar from "../components/Navbar";
import CourseVideo from "../components/Courses/CourseVideo";
import Careers from "../components/Careers";
import Aboutus from "../components/Aboutus";
export let routing = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/verifyotp",
        element: <OtpValidation />,
      },
      {
        path: "/profile",
        element: (
          <PrivateRouter>
            <Profile />
          </PrivateRouter>
        ),
      },
      {
        path: "/create-bootcamp",
        element: <CreateBootcamp />,
      },
      {
        path: "/all-bootcamps",
        element: (
          <PrivateRouter>
            <AllBootcamps /> 
          </PrivateRouter>
        ),
      },
      {
        path: "/edit-bootcamp/:id",
        element: <EditBootcamp />,
      },
      {
        path: `/create-course/:id`,
        element: <CreateCourse />,
      },
      {
        path: "/all-bootcamps/all-courses/:id",
        element: <AllCourses />,
      },
      {
        path: "/all-courses/:id",
        element: <SingleCourse />,
      },
      {
        path: "/edit-course/:id",
        element: <EditCourse />,
      },
      // {
      //  path:"/course-video",
      //  element:<CourseVideo/>
      // },
      {
        path : "/careers",
        element : <Careers/>
      },
      {
        path : "/aboutus",
        element : <Aboutus/>
      },
      {
        path: "*",
        element: <Notfound />,
      },
    ],
  },
]);
