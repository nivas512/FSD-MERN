
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from './pages/login'
import Projects from '../src/pages/projects'
import Tasks from "./pages/tasks"
import Calendar from "./pages/calendar"
import Clients from "./pages/clients"
import Settings from "./pages/settings"
import Team from "./pages/team"
import Dashboard from "./pages/dashboard"
import Register from "./pages/register"
import Admin from "./pages/Admin/adminlayout"
import Admindashboard from "./pages/Admin/admindashboard"
import Userdetails from "./pages/Admin/userdetails"
import AdminSettings from "./pages/Admin/adminsettings"

function App(){
  return(
  <BrowserRouter>
  <Routes>
    <Route path="/"element={<Login/>}/>
    <Route path="/projects" element={<Projects/>}/>
    <Route path="/tasks" element={<Tasks/>}/>
    <Route path="/calendar" element={<Calendar/>}/>
    <Route path="/clients" element={<Clients/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/settings" element={<Settings/>}/>   
    <Route path="/team" element={<Team/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/adminlayout" element={<Admin/>}>
    <Route path="admindashboard" element={<Admindashboard/>}/>
    <Route path="userDetails" element={<Userdetails/>}/>
    <Route path="admintasks" element={<Tasks/>}/>
    <Route path="projects" element={<Projects/>}/>
    <Route path="team" element={<Team/>}/>
    <Route path="settings" element={<AdminSettings/>}/>
     </Route>
  </Routes>

  </BrowserRouter>
  )
}

export default App;
