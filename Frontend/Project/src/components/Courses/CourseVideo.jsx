import { Link, useLocation } from "react-router-dom";

const CourseVideo = ({id}) => {
    let {state} = useLocation();
    console.log(id);
  return (
    <div className="course_video">
        <Link to={`/all-courses/${id}`}>Back</Link>
         <video src={state.videoUrl} controls></video>
    </div>
  )
}

export default CourseVideo