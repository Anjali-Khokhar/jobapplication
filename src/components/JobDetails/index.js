import {useParams} from "react-router-dom"
import {useEffect, useState} from "react"
import Navbar from "../Navbar"
import "./index.css"

const JobDetails = () => {

  const {id} = useParams()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [appliedJobs, setAppliedJobs] = useState(
    JSON.parse(localStorage.getItem("appliedJobs")) || []
  )

  const [savedJobs, setSavedJobs] = useState(
    JSON.parse(localStorage.getItem("savedJobs")) || []
  )

  useEffect(() => {

    const getJob = async () => {

      try {

        const res = await fetch("https://remotive.com/api/remote-jobs")
        const data = await res.json()

        const found = data.jobs.find(j => j.id.toString() === id)

        if (found) {
          setJob(found)
        } else {
          setError("Job not found")
        }

        setLoading(false)

      } catch {

        setError("Failed to load job details")
        setLoading(false)

      }

    }

    getJob()

  }, [id])


  /* APPLY JOB FUNCTION */

  const applyJob = jobId => {

    const alreadyApplied = appliedJobs.includes(jobId)

    if (alreadyApplied) return

    const updated = [...appliedJobs, jobId]

    setAppliedJobs(updated)

    localStorage.setItem("appliedJobs", JSON.stringify(updated))

  }


  /* SAVE JOB FUNCTION */

  const saveJob = () => {

    const alreadySaved = savedJobs.find(j => j.id === job.id)

    if (alreadySaved) return

    const updated = [...savedJobs, job]

    setSavedJobs(updated)

    localStorage.setItem("savedJobs", JSON.stringify(updated))

  }


  const isSaved = savedJobs.some(j => j.id === job?.id)
  const isApplied = appliedJobs.includes(job?.id)


  if (loading) return <p>Loading job details...</p>

  if (error) return <p>{error}</p>

  if (!job) return <p>Job not found</p>


  return (

    <>
      <Navbar />

      <div className="job-details-container">

        <h2>{job.title}</h2>

        <p><strong>Company:</strong> {job.company_name}</p>

        <p><strong>Location:</strong> {job.candidate_required_location}</p>

        <div
          className="job-description"
          dangerouslySetInnerHTML={{__html: job.description}}
        />

        <div className="job-actions">

          <button
            className="apply-btn"
            onClick={() => applyJob(job.id)}
            disabled={isApplied}
          >
            {isApplied ? "Applied ✅" : "Apply"}
          </button>

          <button
            className="save-btn"
            onClick={saveJob}
            disabled={isSaved}
          >
            {isSaved ? "Saved ⭐" : "Save Job"}
          </button>

          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link"
          >
            View Original Job
          </a>

        </div>

      </div>
    </>
  )

}

export default JobDetails