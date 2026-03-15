import {useState} from "react"
import Cookies from "js-cookie"
import {useNavigate, Navigate} from "react-router-dom"
import "./index.css"

const Login = () => {

  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const onSubmitSuccess = jwtToken => {
    Cookies.set("jwt_token", jwtToken, {expires: 30})
    navigate("/dashboard")
  }

  const submitForm = async event => {
    event.preventDefault()

    const userDetails = {username, password}

    const url = "https://apis.ccbp.in/login"

    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      onSubmitSuccess(data.jwt_token)
    } else {
      setError(data.error_msg)
    }
  }

  if (Cookies.get("jwt_token")) {
    return <Navigate to="/dashboard" />
  }

  return (
    <div className="login-container">

      <form className="login-card" onSubmit={submitForm}>

        <h1 className="login-title">Login</h1>

        <label className="login-label">USERNAME</label>
        <input
          className="login-input"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label className="login-label">PASSWORD</label>
        <input
          className="login-input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="login-button" type="submit">
          Login
        </button>

        {error && <p className="error-msg">{error}</p>}

      </form>

    </div>
  )
}

export default Login