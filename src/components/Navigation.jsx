import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css';          //  ➜  add this if you haven’t already

const Navigation = () => {
  const [isOpen, setIsOpen]   = useState(false);
  const [scrolled, setScroll] = useState(false);

  /* Detect page‑scroll */
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Smooth‑scroll helper */
  const handleNavClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el && el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
  className={
    `fixed top-0 start-0 end-0 z-3 transition-bg ` +
    (scrolled ? 'bg-dark bg-opacity-75 backdrop-blur' : 'nav-transparent')
  }
>

      <nav className="container py-3">
        <div className="d-flex justify-content-between align-items-center">
          {/* logo */}
          <div className="fw-bold fs-4 text-white">{mockData.personal.name}</div>

          {/* desktop links */}
          <ul className="d-none d-md-flex list-unstyled mb-0 gap-4">
            {mockData.navigation.map((item) => (
              <li key={item.name}>
                <button
                  className="btn text-light position-relative link-underline"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>

          {/* desktop CTA */}
          <button
            className="d-none d-md-inline btn btn-danger rounded-pill px-4"
            onClick={() => handleNavClick('#contact')}
          >
            Let&nbsp;’s Work Together
          </button>

          {/* mobile menu toggler */}
          <button
            className="d-md-none btn text-light p-0"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* mobile dropdown */}
        {isOpen && (
          <div className="d-md-none mt-3 p-4 bg-dark bg-opacity-95 rounded-3">
            <ul className="list-unstyled mb-3">
              {mockData.navigation.map((item) => (
                <li key={item.name} className="mb-3">
                  <button
                    className="btn w-100 text-start text-light"
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
            <button
              className="btn btn-danger w-100 rounded-pill"
              onClick={() => handleNavClick('#contact')}
            >
              Let&nbsp;’s Work Together
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
