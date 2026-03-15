import {useState} from "react"
import Navbar from "../Navbar"
import "./index.css"

const PostJob = () => {

  const [title,setTitle] = useState("")
  const [company,setCompany] = useState("")
  const [location,setLocation] = useState("")
  const [description,setDescription] = useState("")

  const submitForm = e => {

    e.preventDefault()

    const job = {
      id: Date.now(),
      title,
      company_name: company,
      candidate_required_location: location,
      description
    }

    const jobs = JSON.parse(localStorage.getItem("postedJobs")) || []

    const updated = [...jobs, job]

    localStorage.setItem("postedJobs", JSON.stringify(updated))

    alert("Job Posted Successfully")

    setTitle("")
    setCompany("")
    setLocation("")
    setDescription("")
  }

  return(

    <>
      <Navbar/>

      <div className="postjob-container">

        <form onSubmit={submitForm} className="postjob-form">

          <h2>Post a Job</h2>

          <input
            placeholder="Job Title"
            value={title}
            onChange={e=>setTitle(e.target.value)}
            required
          />

          <input
            placeholder="Company Name"
            value={company}
            onChange={e=>setCompany(e.target.value)}
            required
          />

          <input
            placeholder="Location"
            value={location}
            onChange={e=>setLocation(e.target.value)}
            required
          />

          <textarea
            placeholder="Job Description"
            value={description}
            onChange={e=>setDescription(e.target.value)}
            required
          />

          <button type="submit">
            Post Job
          </button>

        </form>

      </div>
    </>
  )
}

export default PostJob