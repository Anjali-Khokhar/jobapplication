import {Switch, Route} from "react-router-dom"
import './App.css'

import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Jobs from "./components/Jobs"
import JobDetails from "./components/JobDetails"
import BookMarks from"./components/Bookmark"
import ProtectedRoute from "./components/ProtectedRoute/protectedRoute"



function App() {
  return (
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path = "/" component={Dashboard} />
      <ProtectedRoute exact  path = "/jobs" component={Jobs} />
      <ProtectedRoute exact path="/jobs/:id" component={JobDetails} />
      <ProtectedRoute exact path="/bookmarks" component={BookMarks} />
    </Switch>
  )
}

export default App