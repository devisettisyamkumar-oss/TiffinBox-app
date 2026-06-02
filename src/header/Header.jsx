import { useState } from "react";
import "./Header.css";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="header">
      <div className="menu-wrapper">
        <button
          className="menu-btn"
          onClick={() => setShowMenu(!showMenu)}
        >
          ☰
        </button>

        {showMenu && (
          <nav className="sidebar-menu">
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        )}
      </div>

      <button className="view-btn">
        View Menu →
      </button>
    </header>
  );
};

export default Header;