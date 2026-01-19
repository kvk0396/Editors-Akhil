import React from 'react';
import { Instagram, Youtube, Mail, MapPin, Heart } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css'; // for blur, gradient, icon effects

const Footer = () => {

  const handleSocialClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-hero-red text-white position-relative overflow-hidden border-top border-secondary-subtle overflow-hidden bg-hero-blue">
      {/* Background Effects */}
      <div className="footer-blur-layer" />

      <div className="container position-relative py-5">
        <div className="row gy-4">
          {/* Brand Column */}
          <div className="col-lg-6">
            <h3 className="fw-bold mb-3">{mockData.personal.name}</h3>
            <p className="text-danger fw-medium">{mockData.personal.subtitle}</p>
            <p className="text-secondary mb-4" style={{ maxWidth: '500px' }}>
              Creating compelling visual stories that resonate with audiences.
              Specializing in video editing, cinematography, and creative direction.
            </p>

            <div className="d-flex flex-column gap-2">
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} className="text-danger" />
                <a
                  href={`mailto:${mockData.personal.email}`}
                  className="text-decoration-none text-secondary hover-text-white"
                >
                  {mockData.personal.email}
                </a>
              </div>
              <div className="d-flex align-items-center gap-2">
                <MapPin size={16} className="text-danger" />
                <span className="text-secondary">{mockData.personal.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              {mockData.navigation.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="btn btn-link p-0 text-secondary hover-text-white text-start"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3">
            <h5 className="fw-semibold mb-3">Services</h5>
            <ul className="list-unstyled">
              {mockData.services.map((service) => (
                <li key={service.id}>
                  <span className="text-secondary hover-text-white cursor-pointer">
                    {service.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-top border-secondary-subtle mt-5 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary small">Follow me:</span>
            <div className="d-flex gap-2">
              <button
                className="icon-btn bg-dark-subtle hover-bg-red"
                onClick={() => handleSocialClick(mockData.social.youtube)}
              >
                <Youtube size={18} className="icon-hover text-secondary" />
              </button>
              <button
                className="icon-btn bg-dark-subtle hover-bg-instagram"
                onClick={() => handleSocialClick(mockData.social.instagram)}
              >
                <Instagram size={18} className="icon-hover text-secondary" />
              </button>
            </div>
          </div>

          <div className="text-secondary small d-flex align-items-center gap-2 flex-wrap text-center">
            <span>© 2025 {mockData.personal.name}. All rights reserved.</span>
            <span>•</span>
            <span className="d-flex align-items-center gap-1">
              Made with <Heart size={14} className="text-danger" /> in {mockData.personal.location}
            </span>
          </div>
        </div>

        {/* Scroll to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="scroll-top-btn btn btn-danger position-absolute shadow"
        >
          <div className="arrow-up" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
