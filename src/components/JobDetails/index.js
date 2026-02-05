import {useEffect, useState} from 'react'
import {useParams, useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import './index.css'

const JobDetails = () => {
  const {id} = useParams()
  const history = useHistory()

  const [job, setJob] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      history.push('/login')
      return
    }

    const fetchJobDetails = async () => {
      setStatus('loading')
      try {
        const response = await fetch(
          'https://remotive.com/api/remote-jobs'
        )
        const data = await response.json()

        const selectedJob = data.jobs.find(
          eachJob => eachJob.id.toString() === id
        )

        setJob(selectedJob)
        setStatus('success')
      } catch {
        setStatus('failure')
      }
    }

    fetchJobDetails()
  }, [history, id])

  const onSaveJob = () => {
    const savedJobs =
      JSON.parse(localStorage.getItem('savedJobs')) || []

    const isAlreadySaved = savedJobs.some(
      each => each.id === job.id
    )

    if (!isAlreadySaved) {
      const updatedJobs = [...savedJobs, job]
      localStorage.setItem(
        'savedJobs',
        JSON.stringify(updatedJobs)
      )
    }
  }

  const onApplyJob = () => {
    alert('Job applied successfully (mock)')
  }

  return (
    <>
      <Navbar />

      <div className="job-details-page">
        {status === 'loading' && <p>Loading job details...</p>}
        {status === 'failure' && <p>Something went wrong</p>}

        {status === 'success' && job && (
          <div className="job-details-card">
            <h2>{job.title}</h2>
            <p className="company">{job.company_name}</p>
            <p className="location">
              {job.candidate_required_location}
            </p>

            <div
              className="description"
              dangerouslySetInnerHTML={{
                __html: job.description,
              }}
            />

            <div className="actions">
              <button
                className="apply-btn"
                onClick={onApplyJob}
              >
                Apply Job
              </button>

              <button
                className="save-btn"
                onClick={onSaveJob}
              >
                Save ⭐
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default JobDetails