import React from 'react'

const YouTubeServices = () => {
  const videos = [
    { title: "Sunday Service - Faith & Hope", date: "Dec 15, 2024", id: "1" },
    { title: "Wednesday Bible Study - Psalm 23", date: "Dec 11, 2024", id: "2" },
    { title: "Youth Christmas Program", date: "Dec 8, 2024", id: "3" }
  ];

  return (
    <section id="media" className="py-12 md:py-16 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Recorded Services</h2>
          <p className="text-lg md:text-xl text-gray-600">Watch our latest services and programs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {videos.map((video, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-40 md:h-48 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-5xl md:text-6xl mb-2">▶️</div>
                  <p className="text-sm md:text-base">Click to Watch</p>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base">{video.title}</h3>
                <p className="text-gray-600 text-xs md:text-sm">{video.date}</p>
                <button className="mt-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-xs md:text-sm font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform">
                  Watch Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default YouTubeServices