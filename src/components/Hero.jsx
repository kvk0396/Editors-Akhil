import React, { useState, useEffect } from 'react';
import { ChevronDown, Play, Eye } from 'lucide-react';
import { mockData } from '../mock';
import '../custom.css'; // For custom animations, gradients
import './Hero.css';
import Navigation from './Navigation';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const heroSlides = [
    { gradient: 'bg-hero-red', accent: 'text-danger' },
    { gradient: 'bg-hero-blue', accent: 'text-info' },
    { gradient: 'bg-hero-purple', accent: 'text-pink' }
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    el && el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCTAClick = (action) => {
    if (action === 'portfolio') scrollTo('#portfolio');
    else if (action === 'showreel') alert('Showreel would open here - mock');
  };

  return (
    <section id="home" className="position-relative vh-100 overflow-hidden">
      <Navigation />
      {/* Background Layers */}
      <div className={`position-absolute top-0 start-0 w-100 h-100 ${heroSlides[currentSlide].gradient} transition-bg`}>
        <div className="position-absolute top-0 start-0 w-100 h-100 hero-pattern opacity-50"></div>
      </div>

      {/* Content */}
      <div className="position-relative h-100 container py-5 hero-content-padding">
        <div className="row align-items-center h-100">
          {/* Left Side (Image) */}
          <div className="col-lg-6 d-none d-lg-block position-relative">
            <img
              src={mockData.personal.image}
              alt={mockData.personal.name}
              className="img-fluid rounded-4 shadow-lg object-fit-cover h-75 w-75"
              style={{ objectFit: 'cover' }}
            />
            {/* <div className="position-absolute bottom-0 start-0 m-3 px-3 py-2 bg-opacity-25 bg-white rounded-3 border border-white text-white small backdrop-blur">
              <div className="d-flex align-items-center gap-2">
                <div className="pulse-dot bg-success"></div>
                {mockData.personal.location}
              </div>
            </div> */}
          </div>

          {/* Right Side (Text) */}
          <div className="col-lg-6">
            <div className={`transition-fade ${isLoaded ? 'opacity-100' : 'opacity-0'} mb-4`}>
              <h1 className="display-5 fw-bold text-white">
                {mockData.personal.tagline}
              </h1>
              <p className={`fs-4 fw-light ${heroSlides[currentSlide].accent}`}>
                {mockData.personal.subtitle}
              </p>
            </div>

            {/* Mobile Image */}
            <div className={`d-lg-none mb-4 transition-fade ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              <div className="position-relative">
                <img
                  src={mockData.personal.image}
                  alt="mobile"
                  className="img-fluid rounded-3 shadow-lg"
                />
                <div className="position-absolute bottom-0 start-0 m-2 px-2 py-1 bg-opacity-25 bg-white rounded-3 border border-white text-white small backdrop-blur">
                  {mockData.personal.location}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className={`text-light mb-4 transition-fade ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              Passionate visual content creator specializing in storytelling through video editing, motion graphics, and cinematography.
            </p>

            {/* CTA Buttons */}
            <div className={`d-flex flex-column flex-sm-row gap-3 mb-4 transition-fade ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              {/* <button onClick={() => handleCTAClick('showreel')} className="btn btn-danger rounded-pill px-4 d-flex align-items-center gap-2 shadow">
                <Play size={18} />
                Watch Showreel
              </button> */}
              <button onClick={() => handleCTAClick('portfolio')} className="btn btn-outline-light rounded-pill px-4 d-flex align-items-center gap-2">
                <Eye size={18} />
                Explore Portfolio
              </button>
            </div>

            {/* Slide Indicators */}
            <div className={`d-flex gap-2 transition-fade ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`indicator ${index === currentSlide ? 'bg-danger' : 'bg-white opacity-25'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Icon */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 animate-bounce">
        <button onClick={() => scrollTo('#about')} className="btn text-white-50">
          <ChevronDown size={32} />
        </button>
      </div>

      {/* Floating Dots */}
      <div className="d-none d-lg-block">
        <div className="position-absolute top-20 start-10 pulse-dot bg-danger"></div>
        <div className="position-absolute top-40 end-20 pulse-dot bg-info"></div>
        <div className="position-absolute bottom-40 start-20 pulse-dot bg-warning"></div>
      </div>
    </section>
  );
};

export default Hero;
