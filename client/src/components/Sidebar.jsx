import Logo from "./Logo"

// the dark menu on the left, it turns into a top bar on small screens
export default function Sidebar({ links, page, setPage, name, logout }) {
  return (
    <aside className="side">
      <Logo />
      <nav className="side-links">
        {links.map(p => (
          <button key={p} className={p === page ? "nav active" : "nav"} onClick={() => setPage(p)}>{p}</button>
        ))}
      </nav>
      <div className="user">
        <span>{name}</span>
        <button onClick={logout}>Log out</button>
      </div>
    </aside>
  )
}
