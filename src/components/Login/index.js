import {useState} from "react"
import Cookies from "js-cookie"
import {Redirect} from "react-router-dom"
import "./index.css"

const Login = (props) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [showError, setShowError] = useState(false)

  const apiUrl = "https://apis.ccbp.in/login"
  
  const submitForm = async (event) => {
    event.preventDefault()

    const userDetails = {username, password}
    const options = {
      method: "POST",
      Headers: {"Content-Type": "application/json"},
      body: JSON.stringify(userDetails)
    }
    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()
      Cookies.set("jwt_token", data.jwt_token, {expires: 30})
      const {history} = props
      history.replace("/")
    } else {
      const data = await response.json()
      setErrorMsg(data.error_msg)
      setShowError(true)
    }

  }

  if (Cookies.get("jwt_token") !== undefined) {
    return <Redirect to="/" />
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={submitForm}>
        <h1 className="login-heading">Login</h1>

        <label className="label" htmlFor="username">USERNAME</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input"
        />

        <label className="label" htmlFor="password">PASSWORD</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />

        <button type="submit" className="login-button">
          Login
        </button>

        {showError && <p className="error-text">*{errorMsg}</p>}
      </form>
    </div>
  )
}

export default Login