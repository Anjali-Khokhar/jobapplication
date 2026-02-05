import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {useHistory} from 'react-router-dom'
import Navbar from '../Navbar'
import './index.css'

const BookMarks = () => {
  const [savedJobs, setSavedJobs] = useState([])
  const history = useHistory()

  useEffect(() => {
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      history.push('/login')
    } else {
      const jobs = JSON.parse(localStorage.getItem('savedJobs')) || []
      setSavedJobs(jobs)
    }
  }, [history])

  const onRemoveJob = id => {
    const updatedJobs = savedJobs.filter(job => job.id !== id)
    setSavedJobs(updatedJobs)
    localStorage.setItem('savedJobs', JSON.stringify(updatedJobs))
  }

  const onViewDetails = id => {
    history.push(`/jobs/${id}`)
  }

  return (
    <>
      <Navbar />

      <div className="jobs-page">
        <h1>Bookmarked Jobs ⭐</h1>

        {savedJobs.length === 0 ? (
          <p>No saved jobs</p>
        ) : (
          <ul className="jobs-list">
            {savedJobs.map(job => (
              <li
                key={job.id}
                className="job-card clickable"
                onClick={() => onViewDetails(job.id)}
              >
                <h3>{job.title}</h3>
                <p>{job.company_name}</p>
                <p>{job.candidate_required_location}</p>

                <button
                  className="remove-btn"
                  onClick={e => {
                    e.stopPropagation()
                    onRemoveJob(job.id)
                  }}
                >
                  Remove ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default BookMarks