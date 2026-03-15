import {useState, useEffect} from "react"
import {useNavigate} from "react-router-dom"
import Navbar from "../Navbar"
import "./index.css"

const BookMarks = () => {

  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])

  useEffect(() => {
  const storedJobs = localStorage.getItem("savedJobs")

  if (storedJobs) {
    setJobs(JSON.parse(storedJobs))
  } else {
    setJobs([])
  }
}, [])

  const removeJob = id => {

    const updated = jobs.filter(job => job.id !== id)

    setJobs(updated)

    localStorage.setItem("savedJobs", JSON.stringify(updated))

  }

  return (

    <>
      <Navbar/>

      <div className="bookmark-container">

        <h1>Saved Jobs</h1>

        {jobs.length === 0 ? (
          <div className="no-jobs">
  <h2>No Saved Jobs Yet</h2>
  <p>Start saving jobs you like ⭐</p>
</div>
        ) : (

          <div className="bookmark-grid">

            {jobs.map(job => (

              <li key={job.id} className="bookmark-card">

                <h3>{job.title}</h3>

                <p>{job.company_name}</p>

                <p>{job.candidate_required_location}</p>

                <div className="bookmark-buttons">

  <button
    className="details-btn"
    onClick={() => navigate(`/jobs/${job.id}`)}
  >
    View Details
  </button>

  <button
    className="remove-btn"
    onClick={() => removeJob(job.id)}
  >
    Remove
  </button>

</div>

              </li>

            ))}

          </div>

        )}

      </div>
    </>
  )
}

export default BookMarks