import React, { useState, useEffect } from 'react';
import { Calendar, Briefcase, Award } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeExperience, setActiveExperience] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 992);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('experience');
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="experience" className="position-relative text-white py-5 overflow-hidden bg-hero-blue">
      {/* Background Effects */}
      <div className="custom-blur-layer" />

      <div className="container">
        {/* Header */}
        <div className={`text-center mb-5 fade-up ${isVisible ? 'visible' : ''}`}>
          <h2 className="display-4 fw-bold">
            My <span className="text-danger">Experience</span>
          </h2>
          <p className="text-secondary fs-5 mx-auto" style={{ maxWidth: '600px' }}>
            Journey through my professional experiences and creative milestones
          </p>
          <div className="gradient-line mx-auto mt-3"></div>
        </div>

        <div className="row gx-5">
          {/* Timeline */}
          <div className="col-lg-6 position-relative">
            <div className="timeline-line" />
            <div className="d-flex flex-column gap-5">
              {mockData.experience.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`position-relative transition-item ${isVisible ? 'visible' : ''} ${
                    activeExperience === index ? 'active-scale' : ''
                  }`}
                  style={{ transitionDelay: `${500 + index * 200}ms` }}
                  onClick={() => {
                    setActiveExperience(index);
                    if (isMobile) setShowModal(true);
                  }}

                >
                  {/* Dot */}
                  <div className={`timeline-dot ${activeExperience === index ? 'active-dot' : ''}`} />

                  {/* Card */}
                  <div
                    className={`ms-5 p-4 rounded-4 border ${
                      activeExperience === index ? 'border-danger bg-dark bg-opacity-50' : 'border-secondary-subtle'
                    }`}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="fw-bold">{exp.company}</h5>
                        <p className="text-danger fw-medium mb-0">{exp.role}</p>
                      </div>
                      <small className="text-white d-flex align-items-center gap-1">
                        <Calendar size={16} /> {exp.duration}
                      </small>
                    </div>
                    {exp.description.map((desc, idx) => (
                      <div key={idx} className="d-flex gap-2 text-secondary small">
                        <div className="timeline-desc-dot" />
                        <p>{desc}</p>
                      </div>
                    ))}
                    <div className={`mt-3 timeline-underline ${activeExperience === index ? 'active-line' : ''}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Details */}
          {!isMobile && (
          <div className="col-lg-6 ">
            <div className={`fade-right ${isVisible ? 'visible' : ''}`}>
              <div className=" bg-opacity-75 border border-secondary rounded-4 p-4 sticky-top top-0">
                <div className="d-flex align-items-center gap-3 mb-4 ">
                  <div className="bg-gradient-icon rounded-3 p-3">
                    <Briefcase size={20} className="text-white" />
                  </div>
                  <div>
                    <h4 className="mb-0">{mockData.experience[activeExperience].company}</h4>
                    <p className="text-danger mb-0">{mockData.experience[activeExperience].role}</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 text-white mb-3 ">
                  <Calendar size={16} />
                  <span>{mockData.experience[activeExperience].duration}</span>
                </div>

                <h6 className="text-white mb-3">Key Responsibilities:</h6>
                {mockData.experience[activeExperience].description.map((desc, idx) => (
                  <div key={idx} className="d-flex gap-2 mb-2 text-light">
                    <Award size={16} className="text-danger mt-1" />
                    <p>{desc}</p>
                  </div>
                ))}

                <h6 className="text-white mt-4 mb-2">Skills Applied:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {['Video Editing', 'Motion Graphics', 'Color Grading', 'Content Strategy'].map((skill, idx) => (
                    <span key={idx} className="badge bg-danger-600 text-light border border-secondary">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Navigation Dots */}
                <div className="d-flex justify-center gap-2 mt-4">
                  {mockData.experience.map((_, idx) => (
                    <button
                      key={idx}
                      className={`nav-dot ${activeExperience === idx ? 'bg-danger' : 'bg-secondary'}`}
                      onClick={() => setActiveExperience(idx)}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          )}

        </div>
      </div>
      {isMobile && showModal && (
  <div className="experience-modal-backdrop">
    <div className="experience-modal">
      <button
        className="modal-close"
        onClick={() => setShowModal(false)}
      >
        ✕
      </button>

      <h4>{mockData.experience[activeExperience].company}</h4>
      <p className="text-danger">
        {mockData.experience[activeExperience].role}
      </p>

      <p className="small text-secondary">
        {mockData.experience[activeExperience].duration}
      </p>

      <h6 className="mt-3">Key Responsibilities</h6>
      {mockData.experience[activeExperience].description.map((d, i) => (
        <p key={i} className="small">{d}</p>
      ))}

      <h6 className="mt-3">Skills</h6>
      <div className="d-flex flex-wrap gap-2">
        {['Video Editing', 'Motion Graphics', 'Color Grading'].map((s, i) => (
          <span key={i} className="badge bg-danger">{s}</span>
        ))}
      </div>
    </div>
  </div>
)}

    </section>
  );
};

export default Experience;
