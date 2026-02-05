import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {useHistory} from 'react-router-dom'
import Navbar from '../Navbar'
import './index.css'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [status, setStatus] = useState('loading')
  const history = useHistory()

  useEffect(() => {
    const jwtToken = Cookies.get('jwt_token')

    if (!jwtToken) {
      history.push('/login')
    } else {
      fetchJobs()
    }
  }, [history])

  const fetchJobs = async () => {
    setStatus('loading')
    try {
      const response = await fetch('https://remotive.com/api/remote-jobs')
      const data = await response.json()
      setJobs(data.jobs)
      setStatus('success')
    } catch {
      setStatus('failure')
    }
  }

  return (
    <>
      <Navbar />

      <div className="jobs-page">
        <h1 className="page-title">Find Your Dream Job 🚀</h1>

        {status === 'loading' && <p>Loading jobs...</p>}
        {status === 'failure' && <p>Something went wrong</p>}

        {status === 'success' && (
          <ul className="jobs-list">
            {jobs.map(job => (
              <li key={job.id} className="job-card">
                <h3>{job.title}</h3>
                <p className="company">{job.company_name}</p>
                <p className="location">
                  {job.candidate_required_location}
                </p>

                <div className="btns">
                  <button
                    className="view-btn"
                    onClick={() => history.push(`/jobs/${job.id}`)}
                  >
                    View Details
                  </button>

                  <button
                    className="save-btn"
                    onClick={() => {
                      const savedJobs =
                        JSON.parse(localStorage.getItem('savedJobs')) || []

                      if (!savedJobs.some(j => j.id === job.id)) {
                        localStorage.setItem(
                          'savedJobs',
                          JSON.stringify([...savedJobs, job])
                        )
                      }
                    }}
                  >
                    Save ⭐
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default Jobs