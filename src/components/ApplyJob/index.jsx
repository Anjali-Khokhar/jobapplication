import {useState} from "react"
import {useParams, useNavigate} from "react-router-dom"
import Navbar from "../Navbar"
import "./index.css"

const ApplyJob = () => {

  const {id} = useParams()
  const navigate = useNavigate()

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [resume,setResume] = useState("")
  const [message,setMessage] = useState("")

  const submitForm = e => {

    e.preventDefault()

    const applications =
      JSON.parse(localStorage.getItem("applications")) || []

    const alreadyApplied = applications.find(
      app => app.jobId === id && app.email === email
    )

    if (alreadyApplied) {
      setMessage("You already applied for this job")
      return
    }

    const application = {
      jobId: id,
      name,
      email,
      resume
    }

    const updated = [...applications, application]

    localStorage.setItem(
      "applications",
      JSON.stringify(updated)
    )

    alert("Application submitted successfully")

    setName("")
    setEmail("")
    setResume("")

    navigate("/jobs")

  }

  return (

    <>
      <Navbar/>

      <div className="apply-container">

        <form onSubmit={submitForm} className="apply-form">

          <h2>Apply for Job</h2>

          <input
            placeholder="Your Name"
            value={name}
            onChange={e=>setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            required
          />

          <input
            placeholder="Resume Link (Google Drive / Portfolio)"
            value={resume}
            onChange={e=>setResume(e.target.value)}
            required
          />

          <button type="submit">
            Submit Application
          </button>

          {message && <p>{message}</p>}

        </form>

      </div>
    </>
  )
}

export default ApplyJob