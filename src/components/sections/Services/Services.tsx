import React from 'react'

const Services = () => {
  const services = [
    { title: "Pastoral Care", description: "Guidance and support for life's journey", icon: "🤝" },
    { title: "Counseling", description: "Professional Christian counseling services", icon: "💬" },
    { title: "Community Outreach", description: "Serving our local community", icon: "❤️" },
    { title: "Children's Ministry", description: "Nurturing young hearts and minds", icon: "👶" }
  ];

  return (
    <section id="services" className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg md:text-xl text-gray-600">How we serve our community</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform">
              <div className="text-4xl md:text-5xl mb-4 text-center">{service.icon}</div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 text-center">{service.title}</h3>
              <p className="text-gray-600 text-center text-sm md:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services