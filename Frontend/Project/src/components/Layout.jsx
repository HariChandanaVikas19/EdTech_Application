import { Link, Outlet } from "react-router-dom"

const Layout = () => {
  return (
    <nav>
        <div className="navbar">
        <Link to="/">Home</Link>
         <Link to="/all-bootcamps">Bootcamps</Link>
         {/* <Link to="/create-bootcamp">CreateBootcamp</Link> */}
        {/* <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link> */}
    </div>
    <Outlet/>
    </nav>
  )
}

export default Layout