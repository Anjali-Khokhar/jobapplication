import {useNavigate} from 'react-router-dom'
import Navbar from '../Navbar'
import "./index.css"

function Dashboard() {

  const navigate = useNavigate()

  const onClickGetStarted = () => {
    navigate('/jobs')
  }

  return (
    <>
      <Navbar/>

      <div className="dashboard-bg">

        <div className="dashboard-card">

          <h1 className="dashboard-title">
            Welcome to the Dashboard
          </h1>

          <p className="dashboard-description">
            This is your central hub for managing your activities.
          </p>

          <button
            className="dashboard-button"
            onClick={onClickGetStarted}
          >
            Get Started
          </button>

        </div>

      </div>
    </>
  )
}

export default Dashboard