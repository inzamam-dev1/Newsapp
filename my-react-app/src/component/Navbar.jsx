import { useEffect, useState } from "react";

const Navbar = ({ setcategory }) => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const categories = [
    "technology",
    "business",
    "health",
    "sports",
    "entertainment",
  ];

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDark(true);
      document.body.setAttribute("data-theme", "dark");
    }
  }, []);

  // Update theme
  useEffect(() => {
    document.body.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-badge">NewsMag</span>
        </div>

        {/* Mobile Toggle */}
        <button className="menu-toggle" onClick={() => setOpen(!open)}>
          ☰
        </button>

        {/* Menu */}
        <ul className={`nav-menu ${open ? "open" : ""}`}>
          {categories.map((item) => (
            <li
              key={item}
              className="nav-item"
              onClick={() => {
                setcategory(item);
                setOpen(false);
              }}
            >
              {item}
            </li>
          ))}

          {/* Dark Mode Toggle */}
          <li className="nav-item">
            <button
              className="theme-btn"
              onClick={() => setDark(!dark)}
            >
              {dark ? "☀️ Light" : "🌙 Dark"}
            </button>
          </li>

          <li className="nav-item">
            <button className="subscribe-btn">Subscribe</button>
          </li>

          <li className="nav-item login">Login</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
