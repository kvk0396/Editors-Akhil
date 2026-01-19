import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Send, Instagram, Youtube, MessageCircle } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    const element = document.getElementById('contact');
    if (element) observer.observe(element);
    return () => element && observer.unobserve(element);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xqeebbvl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage("Thank you for your message! I'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitMessage("Something went wrong. Please try again later.");
      }
    } catch (error) {
      setSubmitMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(""), 5000);
    }
  };


  const handleSocialClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };


  const handleWhatsAppClick = () => {
    const phone = "919398109496"; // no +, no spaces
    const message = "Hi Akhil, I came across your portfolio and would like to connect.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };


  return (
    <section id="contact" className="py-5 position-relative text-white overflow-hidden bg-hero-blue">
      {/* Background Circles */}
      <div className="bg-circle red top-25 start-10"></div>
      <div className="bg-circle teal bottom-25 end-10"></div>
      <div className="bg-circle orange center"></div>

      <div className="container position-relative">
        {/* Section Header */}
        <div className={`text-center mb-5 transition-fade ${isVisible ? 'show' : ''}`}>
          <h2 className="display-5 fw-bold">Let's <span className="text-danger">Connect</span></h2>
          <p className="lead text-light mx-auto" style={{ maxWidth: '600px' }}>
            Ready to create something amazing together? Drop me a message and let's discuss your next project.
          </p>
          <div className="bg-danger rounded mx-auto mt-3" style={{ width: '100px', height: '4px' }}></div>
        </div>

        <div className="row g-4 align-items-start">
          {/* Contact Info */}
          <div className={`col-lg-6 transition-slide-left ${isVisible ? 'show' : ''}`}>
            <div className="d-flex flex-column gap-4">
              {/* Get In Touch Card */}
              <div className="bg-secondary bg-opacity-10 border border-secondary rounded p-4">
                <h4 className="text-white mb-4">Get In Touch</h4>
                <div className="d-flex align-items-start gap-3 mb-3">
                  <div className="icon-square bg-danger bg-gradient text-white d-flex align-items-center justify-content-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <small className="text-white">Email</small><br />
                    <a href={`mailto:${mockData.personal.email}`} className="text-white text-decoration-none">
                      {mockData.personal.email}
                    </a>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-3">
                  <div className="icon-square bg-info text-white d-flex align-items-center justify-content-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <small className="text-white">Location</small><br />
                    <p className="mb-0 text-white">{mockData.personal.location}</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="icon-square bg-success text-white d-flex align-items-center justify-content-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <small className="text-white">Mobile</small><br />
                    <button onClick={handleWhatsAppClick} className="btn btn-link p-0 text-white">
                      {mockData.social.phone}
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-secondary bg-opacity-10 border border-secondary rounded p-4">
                <h5 className="text-white mb-3">Follow My Work</h5>
                <div className="d-flex gap-3">
                  <button
                    className="icon-btn bg-youtube"
                    onClick={() => handleSocialClick(mockData.social.youtube)}
                  >
                    <Youtube size={18} className="icon-hover text-secondary" />
                  </button>

                  <button
                    className="icon-btn bg-dark-subtle bg-instagram"
                    onClick={() => handleSocialClick(mockData.social.instagram)}
                  >
                    <Instagram size={18} className="icon-hover text-secondary" />
                  </button>

                </div>
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppClick}
                className="btn btn-success w-100 py-3 fw-medium d-flex align-items-center justify-content-center gap-2"
              >
                <MessageCircle size={20} />
                Quick Chat on WhatsApp
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`col-lg-6 transition-slide-right ${isVisible ? 'show' : ''}`}>
            <div className="bg-secondary bg-opacity-10 border border-secondary rounded p-4">
              <h4 className="text-white mb-4">Send Me a Message</h4>

              {submitMessage && (
                <div className="alert alert-success">{submitMessage}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-light">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Your full name"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label text-light">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label text-light">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    required
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-danger w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;