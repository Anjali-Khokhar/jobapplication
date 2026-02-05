import {Link, withRouter} from 'react-router-dom'
import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import './index.css'

const Navbar = props => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const jobs = JSON.parse(localStorage.getItem('savedJobs')) || []
    setCount(jobs.length)
  }, [props.location])

  const onLogout = () => {
    Cookies.remove('jwt_token')
    props.history.replace('/login')
  }

  return (
    <nav className="navbar">
      <h2 className="logo">JobBoard</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Dashboard</Link>
        </li>
        <li>
          <Link to="/jobs">Jobs</Link>
        </li>
        <li>
          <Link to="/bookmarks">
            Bookmarks ⭐ ({count})
          </Link>
        </li>
        <li>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Navbar)