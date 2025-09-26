import React from 'react'

const UpcomingPrograms = () => {
  const programs = [
    { title: "Sunday Worship", date: "Every Sunday", time: "10:00 AM", icon: "⛪" },
    { title: "Bible Study", date: "Wednesday", time: "7:00 PM", icon: "📖" },
    { title: "Youth Fellowship", date: "Friday", time: "6:30 PM", icon: "👥" },
    { title: "Prayer Meeting", date: "Tuesday", time: "6:00 AM", icon: "🙏" }
  ];

  return (
    <section id="programs" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Upcoming Programs</h2>
          <p className="text-lg md:text-xl text-gray-600">Join us for these meaningful gatherings</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform">
              <div className="text-4xl md:text-5xl mb-4 text-center">{program.icon}</div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 text-center">{program.title}</h3>
              <p className="text-indigo-600 font-medium text-center">{program.date}</p>
              <p className="text-gray-600 text-center">{program.time}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingPrograms