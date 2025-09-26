"use client"; 
import React, { useState } from "react";


const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { title: "Welcome to Liberty Christian Centre", subtitle: "Where faith meets community", image: "🏛️" },
    { title: "Sunday Worship Service", subtitle: "Join us every Sunday at 10:00 AM", image: "✨" },
    { title: "Youth Ministry", subtitle: "Building the next generation", image: "👥" }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-r from-indigo-100 to-purple-100">
      <div className="absolute inset-0 flex transition-transform duration-500" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {slides.map((slide, index) => (
          <div key={index} className="w-full flex-shrink-0 flex items-center justify-center">
            <div className="text-center px-4">
              <div className="text-8xl md:text-9xl mb-4">{slide.image}</div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{slide.title}</h1>
              <p className="text-lg md:text-xl text-gray-700">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={prevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
};

export default HeroSlider