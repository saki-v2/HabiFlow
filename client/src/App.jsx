import { useEffect, useState } from "react"
import Landing from "./pages/Landing"
import Auth from "./pages/Auth"
import Dashboard from "./pages/Dashboard"
import Habits from "./pages/Habits"
import Tasks from "./pages/Tasks"
import Progress from "./pages/Progress"
import Reminders from "./pages/Reminders"
import Settings from "./pages/Settings"
import Administration from "./pages/Administration"
import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"
import Pulse from "./components/Pulse"
import { api } from "./api/api"

// the pages in the sidebar, add a new page here
const pages = { Dashboard, "My Habits": Habits, "Tasks & Schedule": Tasks, Progress, Reminders, Settings, Administration }

export default function App() {
  // login details saved in the browser
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [name, setName] = useState(localStorage.getItem("name"))
  const [role, setRole] = useState(localStorage.getItem("role"))
  // which screen is open
  const [view, setView] = useState("landing")
  const [page, setPage] = useState("Dashboard")
  const [ai, setAi] = useState(false)
  const [unread, setUnread] = useState(0)

  // count the unread reminders each time the page changes
  useEffect(() => {
    if (token) api("/reminders").then(items => setUnread(items.filter(i => !i.read).length)).catch(() => {})
  }, [token, page])

  // save the login details after signing in
  const login = data => {
    localStorage.setItem("token", data.token)
    localStorage.setItem("name", data.name)
    localStorage.setItem("role", data.role)
    setToken(data.token)
    setName(data.name)
    setRole(data.role)
  }

  // save a new display name
  const rename = value => {
    localStorage.setItem("name", value)
    setName(value)
  }

  // clear the login details and go back to the landing page
  const logout = () => {
    localStorage.clear()
    setToken(null)
    setPage("Dashboard")
    setView("landing")
  }

  if (!token) return view === "landing" ? <Landing go={setView} /> : <Auth mode={view} go={setView} onDone={login} />

  const Page = pages[page]
  // only the admin sees the Administration page
  const links = Object.keys(pages).filter(p => p !== "Administration" || role === "admin")

  return (
    <div className="shell">
      <Sidebar links={links} page={page} setPage={setPage} name={name} logout={logout} />
      <div className="content">
        <Topbar unread={unread} openAi={() => setAi(true)} openReminders={() => setPage("Reminders")} />
        <main>
          <Page name={name} rename={rename} go={setPage} />
        </main>
      </div>
      {ai && <Pulse close={() => setAi(false)} />}
    </div>
  )
}
