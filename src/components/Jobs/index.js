import {useEffect, useState} from "react"
import {useNavigate} from "react-router-dom"
import Navbar from "../Navbar"
import "./index.css"
import {ThreeDots} from "react-loader-spinner"
const Jobs = () => {

  const navigate = useNavigate()

  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [savedJobs, setSavedJobs] = useState(
    JSON.parse(localStorage.getItem("savedJobs")) || []
  )

  useEffect(() => {

    const getJobs = async () => {

      try {

        const res = await fetch("https://remotive.com/api/remote-jobs")
        const data = await res.json()

        if (data.jobs) {
          setJobs(data.jobs)
        } else {
          setJobs([])
        }

        setLoading(false)

      } catch {
        setError("Failed to fetch jobs")
        setLoading(false)
      }

    }

    getJobs()

  }, [])

  const saveJob = job => {

    const alreadySaved = savedJobs.find(j => j.id === job.id)

    if (alreadySaved) return

    const updated = [...savedJobs, job]

    setSavedJobs(updated)

    localStorage.setItem("savedJobs", JSON.stringify(updated))

  }

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.candidate_required_location.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <h2>Loading jobs...</h2>

  if (error) return <h2>{error}</h2>
  if (loading) {
  return (
    <div className="loader-container">
      <ThreeDots
        height="50"
        width="50"
        color="#4f46e5"
      />
    </div>
  )
}
if (filtered.length === 0) {
  return (
    <div className="no-jobs">
      <h2>No Jobs Found</h2>
      <p>Try searching for another role or location</p>
    </div>
  )
}
  return (

    <>
      <Navbar />

      <div className="jobs-container">

        <h1 className="jobs-title">
          Find Your Dream Job 🚀
        </h1>

        <input
          className="search-input"
          placeholder="Search job / location"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {filtered.length === 0 ? (
          <p>No jobs found</p>
        ) : (

          <div className="jobs-grid">

            {filtered.map(job => {

              const isSaved = savedJobs.some(j => j.id === job.id)

              return (

                <div key={job.id} className="job-card">

                  <h3>{job.title}</h3>

                  <p className="company">
                    {job.company_name}
                  </p>

                  <p className="location">
                    {job.candidate_required_location}
                  </p>

                  <div className="job-buttons">

                    <button
                      className="details-btn"
                      onClick={() => navigate(`/jobs/${job.id}`)}
                    >
                      View Details
                    </button>

                    <button
                      className="save-btn"
                      onClick={() => saveJob(job)}
                      disabled={isSaved}
                    >
                      {isSaved ? "Saved ⭐" : "Save ⭐"}
                    </button>

                  </div>

                </div>

              )

            })}

          </div>

        )}

      </div>
    </>
  )

}

export default Jobs