// the bar at the top of every app page with the date, Ask AI and the bell
export default function Topbar({ unread, openAi, openReminders }) {
  return (
    <header className="topbar">
      <span className="muted">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</span>
      <button className="primary" onClick={openAi}>Ask AI</button>
      <button className="bell" onClick={openReminders} aria-label="Reminders">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10 21h4" />
        </svg>
        {unread > 0 && <b>{unread}</b>}
      </button>
    </header>
  )
}
