import Logo from "./Logo"

// the landing page footer, it always sits at the very bottom
export default function Footer({ go }) {
  return (
    <footer className="lp-footer">
      <Logo />
      <span>Small steps. A little better, every day</span>
      <div>
        <button onClick={() => go("login")}>Log in</button>
        <button onClick={() => go("signup")}>Sign up</button>
      </div>
    </footer>
  )
}
