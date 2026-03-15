import {useNavigate, NavLink} from "react-router-dom"
import Cookies from "js-cookie"
import "./index.css"

const Navbar = () => {

  const navigate = useNavigate()

  const logout = () => {
    Cookies.remove("jwt_token")
    navigate("/login")
  }

  return (

    <nav className="navbar">

      <div className="logo">
        JobBoard
      </div>

      <ul className="nav-links">

        <li>
          <NavLink to="/" className="nav-link">Home</NavLink>
        </li>

        <li>
          <NavLink to="/jobs" className="nav-link">Jobs</NavLink>
        </li>

        <li>
          <NavLink to="/saved" className="nav-link">Saved</NavLink>
        </li>

        <li>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </li>

      </ul>

    </nav>

  )
}

export default Navbar