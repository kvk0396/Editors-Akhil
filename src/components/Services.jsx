import React, { useState, useEffect } from 'react';
import { Video, Camera, Palette, Smartphone, ArrowRight, Star } from 'lucide-react';
import { mockData } from '../mock';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('services');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const serviceIcons = {
    'Video Editing': Video,
    'Photography': Camera,
    'Graphic Design': Palette,
    'Social Content': Smartphone
  };

  const handleGetQuote = (serviceName) => {
    alert(`Quote request for ${serviceName} - this is a mock implementation`);
  };

  return (
    <section id="services" className="py-5 text-white position-relative overflow-hidden bg-hero-blue">
      <div className="container position-relative">
        {/* Section Header */}
        <div className={`text-center mb-5 ${isVisible ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`}>
          <h2 className="display-4 fw-bold">
            My <span className="text-danger">Services</span>
          </h2>
          <p className="text-secondary fs-5">
            Comprehensive creative solutions tailored to bring your vision to life
          </p>
          <div className="mx-auto bg-gradient-danger rounded-pill" style={{ width: 100, height: 4 }}></div>
        </div>

        {/* Services Grid */}
        <div className="row g-4 mb-5">
          {mockData.services.map((service, index) => {
            const IconComponent = serviceIcons[service.title];
            const isHovered = hoveredService === index;

            return (
              <div
                className={`col-sm-6 col-lg-3 ${isVisible ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${500 + index * 100}ms` }}
                key={service.id}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="card service-card border-0 h-100 position-relative shadow-sm p-4 text-white">

                  {/* Icon */}
                  <div className="mb-3 text-center">
                    <div className="bg-gradient rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: 60, height: 60, background: '#dc3545' }}>
                      {IconComponent && <IconComponent size={28} />}
                    </div>
                  </div>

                  <h5 className="text-center fw-bold">{service.title}</h5>
                  <p className="text-amber-100 text-center small">{service.description}</p>

                  <ul className="list-unstyled small text-light">
                    {['Professional Quality', 'Fast Delivery', 'Unlimited Revisions'].map((feature, idx) => (
                      <li key={idx} className="d-flex align-items-center mb-1">
                        <Star size={14} className="me-2 text-warning" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="btn btn-danger w-100 mt-auto d-flex align-items-center justify-content-center gap-2 shadow-red-950"
                    onClick={() => handleGetQuote(service.title)}
                  >
                    Get Quote <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Section */}
        <div
  className={`creative-process-card p-4 p-md-5 ${isVisible ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`}
  style={{ transitionDelay: '700ms' }}
>

          <div className="text-center mb-4">
            <h3 className="fw-bold">My Creative Process</h3>
            <p className="text-secondary small text-white">
              From initial concept to final delivery, I ensure every project receives the attention it deserves
            </p>
          </div>

          <div className="row g-4">
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding your vision and requirements' },
              { step: '02', title: 'Planning', desc: 'Creating a detailed project roadmap' },
              { step: '03', title: 'Creation', desc: 'Bringing your ideas to life with precision' },
              { step: '04', title: 'Delivery', desc: 'Final review and project handover' }
            ].map((process, index) => (
              <div className="col-6 col-md-3 text-center" key={index}>
                <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: 60, height: 60 }}>
                  {process.step}
                </div>
                <h6 className="fw-bold">{process.title}</h6>
                <p className="small text-amber-100">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-5 ${isVisible ? 'animate__animated animate__fadeInUp' : 'opacity-0'}`} style={{ transitionDelay: '900ms' }}>
          <h4 className="fw-bold mb-3">Ready to Start Your Project?</h4>
          <p className="text-secondary mb-4">
            Let’s discuss how I can help bring your creative vision to life with professional quality and attention to detail.
          </p>
          <button
            className="btn btn-danger px-4 py-2"
            onClick={() => {
              const contactSection = document.querySelector('#contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
