import React, { useState, useEffect } from 'react';
import { Download, MapPin, GraduationCap, Building } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css'; // Import your custom CSS

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('story');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const handleDownloadResume = () => {
    alert('Resume download would start here - mock only.');
  };

  const tabs = [
    { id: 'story', label: 'My Story', icon: Building },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'location', label: 'Location', icon: MapPin },
  ];

  const tabContent = {
    story: {
      title: "Creative Journey",
      content: mockData.personal.description,
    },
    education: {
      title: "Academic Background",
      content: mockData.personal.education,
    },
    location: {
      title: "Based in Hyderabad",
      content: "Located in the vibrant tech city of Hyderabad...",
    },
  };

  return (
    <section id="about" className="py-5 position-relative overflow-hidden text-white  bg-hero-blue">

      <div className="bg-overlay position-absolute top-0 start-0 w-100 h-100"></div>

      <div className="container position-relative">
        <div className={`text-center mb-5 transition-fade ${isVisible ? 'show' : ''}`}>
          <h2 className="display-5 fw-bold">
            About <span className="text-danger">Me</span>
          </h2>
          <div className="mx-auto my-3 bg-danger rounded" style={{ width: '100px', height: '4px' }}></div>
        </div>

        <div className="row align-items-center g-5">
          {/* Profile Image */}
          <div className={`col-lg-6 transition-slide-left ${isVisible ? 'show' : ''}`}>
            <div className="position-relative text-center about-image-wrapper">
              <img
                src={mockData.personal.aboutmeImg}
                alt={mockData.personal.name}
                className="img-fluid rounded shadow-lg"
              />
              <span className="badge position-absolute bottom-0 end-0 bg-danger px-3 py-2 fs-6 shadow-lg">
                Creative Director
              </span>
            </div>
          </div>

          {/* Content */}
          <div className={`col-lg-6 transition-slide-right ${isVisible ? 'show' : ''}`}>
            {/* Tabs */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`btn d-flex align-items-center gap-2 rounded-pill ${
                      activeTab === tab.id ? 'btn-danger text-white' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="mb-4">
              <h4>{tabContent[activeTab].title}</h4>
              <p className="text-light">{tabContent[activeTab].content}</p>
            </div>

            {/* Stats */}
            <div className="row text-center mb-4">
              <div className="col-6">
                <div className="bg-secondary bg-opacity-25 p-3 rounded">
                  <h5 className="text-danger mb-1">5+</h5>
                  <p className="text-amber-100 small">Years Experience</p>
                </div>
              </div>
              <div className="col-6">
                <div className="bg-secondary bg-opacity-25 p-3 rounded">
                  <h5 className="text-warning mb-1">50+</h5>
                  <p className="text-amber-100 small">Projects Completed</p>
                </div>
              </div>
            </div>

            {/* Button */}
            <a
              href="/Akhil_Osama_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-danger d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill shadow-sm"
              style={{ maxWidth: 'fit-content' }}
            >
              <Download size={20} />
              Download Resume
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
