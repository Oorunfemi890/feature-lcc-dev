import React from 'react'

const Testimonies = () => {
  const testimonies = [
    { name: "Sarah Johnson", text: "This church has been a blessing to my family. The community is so welcoming!", role: "Member since 2020" },
    { name: "Michael Brown", text: "The youth program helped my teenager grow in faith and make wonderful friendships.", role: "Parent" },
    { name: "Emma Davis", text: "Pastor John's sermons are always inspiring and biblically sound.", role: "Member since 2018" }
  ];

  return (
    <section id="testimonies" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Testimonies</h2>
          <p className="text-lg md:text-xl text-gray-600">Hear from our church family</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonies.map((testimony, index) => (
            <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-4xl mb-4">💬</div>
              <p className="text-gray-700 mb-4 italic text-sm md:text-base">{testimony.text}</p>
              <div>
                <h4 className="font-semibold text-gray-900">{testimony.name}</h4>
                <p className="text-indigo-600 text-sm">{testimony.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonies