import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Church Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">⛪</span>
              </div>
              <span className="text-xl font-bold text-white">
                Liberty Christian Centre
              </span>
            </div>
            <p className="text-gray-300 mb-4 text-sm md:text-base">
              A community of faith where everyone belongs. Join us as we grow together in love, 
              worship, and service to God and our community.
            </p>
            <div className="space-y-2 text-sm md:text-base">
              <p className="text-gray-300">📍 123 Church Street, Your City</p>
              <p className="text-gray-300">📞 (555) 123-4567</p>
              <p className="text-gray-300">✉️ info@gracefellowship.org</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm md:text-base font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="#programs" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm md:text-base">Programs</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm md:text-base">Services</a></li>
              <li><a href="#testimonies" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm md:text-base">Testimonies</a></li>
              <li><a href="#media" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm md:text-base">Media</a></li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="text-sm md:text-base font-semibold text-white tracking-wider uppercase mb-4">Service Times</h3>
            <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
              <li className="text-gray-300">Sunday: 10:00 AM</li>
              <li className="text-gray-300">Wednesday: 7:00 PM</li>
              <li className="text-gray-300">Friday Youth: 6:30 PM</li>
              <li className="text-gray-300">Prayer: Tue 6:00 AM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-purple-800/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-300 text-xs md:text-sm text-center md:text-left">
            © {new Date().getFullYear()} Liberty Christian Centre. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
              <span className="sr-only">Facebook</span>
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
              <span className="sr-only">YouTube</span>
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
              <span className="sr-only">Instagram</span>
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.017 0C8.396 0 7.989.016 6.756.072 5.526.127 4.706.333 3.991.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.139C.333 4.854.127 5.674.072 6.904.016 8.137 0 8.544 0 12.017c0 3.470.016 3.878.072 5.109.055 1.23.26 2.05.558 2.765.306.789.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.715.297 1.535.503 2.765.558 1.231.056 1.638.072 5.109.072 3.47 0 3.878-.016 5.109-.072 1.23-.055 2.05-.26 2.765-.558.789-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.297-.715.503-1.535.558-2.765.056-1.23.072-1.637.072-5.109 0-3.472-.016-3.88-.072-5.11-.055-1.23-.26-2.05-.558-2.765a5.847 5.847 0 0 0-1.384-2.126A5.847 5.847 0 0 0 15.875.63C15.16.333 14.34.127 13.11.072 11.879.016 11.472 0 8.002 0h.015zm-.117 2.164c.408-.006.883-.01 1.36-.01 3.408 0 3.81.016 5.154.072 1.244.056 1.92.26 2.369.432.596.232 1.021.508 1.467.954.446.446.722.87.954 1.467.172.449.376 1.125.432 2.369.056 1.344.072 1.746.072 5.154 0 3.408-.016 3.81-.072 5.154-.056 1.244-.26 1.92-.432 2.369a3.93 3.93 0 0 1-.954 1.467c-.446.446-.87.722-1.467.954-.449.172-1.125.376-2.369.432-1.344.056-1.746.072-5.154.072-3.408 0-3.81-.016-5.154-.072-1.244-.056-1.92-.26-2.369-.432a3.93 3.93 0 0 1-1.467-.954 3.93 3.93 0 0 1-.954-1.467c-.172-.449-.376-1.125-.432-2.369-.056-1.344-.072-1.746-.072-5.154 0-3.408.016-3.81.072-5.154.056-1.244.26-1.92.432-2.369.232-.596.508-1.021.954-1.467.446-.446.87-.722 1.467-.954.449-.172 1.125-.376 2.369-.432 1.176-.05 1.631-.064 4.037-.064l.117.01zm.117 13.103a4.26 4.26 0 1 1 0-8.52 4.26 4.26 0 0 1 0 8.52zm0-6.844a2.584 2.584 0 1 0 0 5.168 2.584 2.584 0 0 0 0-5.168zm5.14-2.593a.996.996 0 1 1-1.992 0 .996.996 0 0 1 1.992 0z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer