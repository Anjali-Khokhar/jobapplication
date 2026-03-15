import {Link} from "react-router-dom"
import "./index.css"

const Home = () => {
  return (
    <div className="home-container">

      <h1>Job Board</h1>
      <p>Find your dream remote job</p>

      <Link to="/jobs">
        <button className="home-btn">Browse Jobs</button>
      </Link>

    </div>
  )
}

export default Home