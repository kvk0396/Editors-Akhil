import React, { useState, useEffect } from 'react';
import { Play, Eye, Filter, X } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css'; // For custom animations, gradients
const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ITEMS_PER_LOAD = 6;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    const element = document.getElementById('portfolio');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
      setVisibleCount(ITEMS_PER_LOAD);
  }, [selectedCategory]);

    

  const categories = ['All', 'Short Films', 'Video Edits', 'Photo Edits', 'Motion Graphics'];

  const filteredProjects = selectedCategory === 'All'
    ? mockData.portfolio
    : mockData.portfolio.filter(project => project.category === selectedCategory);
  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;
  const isExpanded = visibleCount >= filteredProjects.length;
  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="portfolio" className="position-relative py-5 text-white overflow-hidden overflow-hidden bg-hero-blue">
      {/* Background pattern can be done via CSS or image overlay if needed */}

      <div className="container position-relative">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">
            My <span className="text-danger">Portfolio</span>
          </h2>
          <p className="text-light mx-auto mb-3" style={{ maxWidth: '600px' }}>
            Explore my creative work spanning across different mediums and storytelling formats
          </p>
          <div className="mx-auto" style={{ width: '100px', height: '4px', background: 'linear-gradient(to right, #f87171, #fb923c)' }}></div>
        </div>

        {/* Category Filter */}
        <div className={`d-flex flex-wrap justify-content-center gap-2 mb-4 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`btn d-flex align-items-center gap-2 px-4 py-2 rounded-pill fw-medium ${
                selectedCategory === category ? 'btn-danger shadow' : 'btn-outline-light'
              }`}
            >
              <Filter size={16} />
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="row g-4">
          {visibleProjects.map((project, index) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <div
                className="card bg-secondary text-white h-100 border-0 rounded-4 overflow-hidden position-relative"
                style={{ cursor: 'pointer', transition: 'transform 0.3s ease-in-out' }}
                onClick={() => openModal(project)}
              >
                <div className="position-relative" style={{ height: '250px', overflow: 'hidden' }}>
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-100 h-100 object-fit-cover"
                    style={{ transition: 'transform 0.5s' }}
                  />
                  {/* Overlay */}
                  <div className="position-absolute top-0 start-0 w-100 h-100  bg-opacity-50 d-flex flex-column justify-content-end p-3 opacity-0 hover-overlay">
                    <div>
                      <span className="text-danger fw-medium small">{project.category}</span>
                      <p className="text-white small mb-0">{project.duration}</p>
                    </div>
                    <div className="d-flex justify-content-end">
                      <div className="btn btn-danger rounded-circle p-2">
                        <Play size={16} className="text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Badge */}
                  <span className="position-absolute top-0 start-0 m-3 badge bg-dark bg-opacity-75 text-white">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="card-body portfolio-card">
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text text-light small">{project.description}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="small">{project.duration}</span>
                    <Eye size={16} className="text-light" />
                  </div>
                </div>

                
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-5">
          {filteredProjects.length > ITEMS_PER_LOAD && (
            <button
              className="btn btn-outline-danger rounded-pill px-5 py-2"
              onClick={() => {
                if (hasMore) {
                  setVisibleCount(prev => prev + ITEMS_PER_LOAD);
                } else {
                  setVisibleCount(ITEMS_PER_LOAD);
                }
              }}
            >
              {hasMore ? 'Load More Projects' : 'Show Less'}
            </button>
          )}
        </div>

      </div>

      {/* Modal */}
      {isModalOpen && selectedProject && (
        <div className="modal show d-block fade" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content bg-dark text-white rounded-4 position-relative">
              <button
                type="button"
                className="btn-close position-absolute top-0 end-0 m-3 btn-close-white"
                onClick={closeModal}
              ></button>
              <div className="row g-0 ">
                <div className="col-md-6">
                  <img
                    src={selectedProject.thumbnail}
                    className="w-100 h-100 object-fit-cover rounded-start"
                    alt={selectedProject.title}
                  />
                </div>
                <div className="col-md-6 p-4 ">
                  <span className="text-danger small fw-medium">{selectedProject.category}</span>
                  <h4 className="fw-bold mt-2">{selectedProject.title}</h4>
                  <p className="text-light">{selectedProject.description}</p>
                  <div className="mb-3">
                    <strong className="text-light">Duration:</strong>{' '}
                    <span className="text-white">{selectedProject.duration}</span>
                  </div>
                  <div className="mb-3">
                    <strong className="text-light">Category:</strong>{' '}
                    <span className="text-white">{selectedProject.category}</span>
                  </div>
                  <div className="d-flex gap-3 mt-4">
                    <button
                      className="btn btn-danger d-flex align-items-center gap-2"
                      disabled={!selectedProject.video}
                      onClick={() => {
                        if (selectedProject.video) {
                          window.open(
                            selectedProject.video,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }
                      }}
                    >
                      <Play size={16} />
                      Watch Project
                    </button>

                    <button className="btn btn-secondary d-flex align-items-center gap-2">
                      <Eye size={16} />
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
