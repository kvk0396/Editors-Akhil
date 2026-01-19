import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { mockData } from "../mock";
import "./Navigation.css";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el && el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ===== DESKTOP NAVBAR ===== */}
      <div className="floating-navbar desktop-nav bg-hero-blue">
        <ul className="nav-links">
          {mockData.navigation.map((item) => (
            <li key={item.name}>
              <button
                className="nav-link-btn"
                onClick={() => handleNavClick(item.href)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ===== MOBILE NAVBAR ===== */}
      <div className="mobile-navbar">
        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {isOpen && (
        <div className="mobile-menu">
          {mockData.navigation.map((item) => (
            <button
              key={item.name}
              className="mobile-nav-link"
              onClick={() => handleNavClick(item.href)}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navigation;
