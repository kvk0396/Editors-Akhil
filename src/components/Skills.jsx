import React, { useState, useEffect } from 'react';
import { mockData } from '../mock';
import './Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const categories = ['all', 'editing', 'design', 'filming', 'platforms'];

  const filteredSkills =
    activeCategory === 'all'
      ? mockData.skills
      : mockData.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-5 text-white position-relative overflow-hidden bg-hero-blue">
      {/* Section Header */}
      <div className="container position-relative">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">
            My <span className="text-danger">Skills</span>
          </h2>
          <p className="text-secondary fs-6 mx-auto" style={{ maxWidth: 600 }}>
            Professional tools and software I use to create compelling visual content
          </p>
          <div className="mx-auto bg-gradient-danger rounded-pill mb-4" style={{ width: 100, height: 4 }}></div>
        </div>

        {/* Category Filter */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`btn rounded-pill px-4 py-2 ${
                activeCategory === category ? 'btn-danger text-white shadow' : 'btn-dark text-light'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="row g-4 justify-content-center">
          {filteredSkills.map((skill, index) => (
            <div className="col-md-4" key={skill.id}>
              <div className="card bg-dark border border-secondary h-100 shadow-sm text-white p-3">
                <div className="d-flex justify-content-start align-items-center mb-3">
                  <div
                    className="rounded d-flex justify-content-center align-items-center"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      width: 64,
                      height: 64
                    }}
                  >
                    <img
                      src={skill.logo}
                      alt={skill.title}
                      className="img-fluid"
                      style={{ width: 40, height: 40 }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div
                      className="d-none align-items-center justify-content-center rounded text-white fw-bold"
                      style={{ backgroundColor: skill.color, width: 40, height: 40 }}
                    >
                      {skill.title.charAt(0)}
                    </div>
                  </div>
                </div>

                <h5 className="fw-bold mb-1">{skill.title}</h5>
                <p className="text-secondary small">{skill.subtitle}</p>

                {/* Proficiency Progress */}
                {/* <div className="small d-flex justify-content-between text-muted mb-1">
                  <span>Proficiency</span>
                  <span className="text-danger">{skill.proficiency}%</span>
                </div> */}
                {/* <div className="progress" style={{ height: '6px' }}>
                  <div
                    className="progress-bar bg-danger"
                    role="progressbar"
                    style={{
                      width: isVisible ? `${skill.proficiency}%` : '0%',
                      transition: `width 1s ease ${index * 0.2}s`
                    }}
                    aria-valuenow={skill.proficiency}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-5">
          <p className="text-secondary mb-3">
            Ready to bring your creative vision to life with professional tools?
          </p>
          <button
            className="btn btn-danger px-5 py-3 shadow"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Let's Collaborate
          </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
