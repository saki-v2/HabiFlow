import Logo from "./Logo"

// scrolls the landing page to a section
const scroll = id => document.getElementById(id).scrollIntoView({ behavior: "smooth" })

// the landing page menu, it stays at the top while you scroll
export default function Navbar({ go }) {
  return (
    <nav className="lp-nav">
      <Logo />
      <div className="lp-links">
        <button onClick={() => scroll("features")}>Features</button>
        <button onClick={() => scroll("how")}>How it works</button>
        <button onClick={() => scroll("faq")}>FAQs</button>
      </div>
      <div className="lp-acct">
        <button className="ghost" onClick={() => go("login")}>Log in</button>
        <button className="primary" onClick={() => go("signup")}>Sign up</button>
      </div>
    </nav>
  )
}
