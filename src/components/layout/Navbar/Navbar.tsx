"use client"; 
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import JoinUsModal from "@components/modals/JoinUsModal/JoinUsModal";
import CelebrateMeModal from "@components/modals/CelebrateMeModal/CelebrateMeModal";
import MemberProfileModal from "@components/modals/MemberProfileModal/MemberProfileModal";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCelebrateModal, setShowCelebrateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigation = (section: string) => {
    if (pathname !== '/') {
      router.push(`/?scrollTo=${section}`);
    } else {
      scrollToSection(section);
    }
    
    setIsMenuOpen(false);
  };

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      const navbarHeight = 64; // 4rem = 64px
      const elementPosition = element.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="bg-white/95 backdrop-blur-lg border-b border-gray-200/50 fixed top-0 w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div 
              className="flex items-center cursor-pointer"
              onClick={() => handleNavigation('home')}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mr-3 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">⛪</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
               Liberty Christian Centre
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <button 
                onClick={() => handleNavigation('home')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigation('programs')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform"
              >
                Programs
              </button>
              <button 
                onClick={() => handleNavigation('services')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform"
              >
                Services
              </button>
              <button 
                onClick={() => handleNavigation('testimonies')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform"
              >
                Testimonies
              </button>
              <button 
                onClick={() => handleNavigation('media')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform"
              >
                Media
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex space-x-3">
            <button 
              onClick={() => setShowCelebrateModal(true)}
              className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-2xl hover:from-yellow-600 hover:to-orange-700 hover:scale-105 transform hover:rotate-1"
            >
              🎉 Celebrate Me
            </button>
            <button 
              onClick={() => setShowJoinModal(true)}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-2xl hover:from-indigo-600 hover:to-purple-700 hover:scale-105 transform"
            >
              Join Us
            </button>
            <button 
              onClick={() => setShowProfileModal(true)}
              className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-2xl hover:from-green-600 hover:to-teal-700 hover:scale-105 transform"
            >
              👤 Profile
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 inline-flex items-center justify-center p-2 rounded-md transition-all duration-300 hover:bg-indigo-50"
            >
              <svg className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-lg rounded-lg mt-2 border border-gray-200/50 shadow-lg">
            <button 
              onClick={() => handleNavigation('home')}
              className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform w-full text-left"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigation('programs')}
              className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform w-full text-left"
            >
              Programs
            </button>
            <button 
              onClick={() => handleNavigation('services')}
              className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform w-full text-left"
            >
              Services
            </button>
            <button 
              onClick={() => handleNavigation('testimonies')}
              className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform w-full text-left"
            >
              Testimonies
            </button>
            <button 
              onClick={() => handleNavigation('media')}
              className="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 hover:bg-indigo-50 hover:scale-105 hover:shadow-md transform w-full text-left"
            >
              Media
            </button>
            <div className="space-y-2 mt-4">
              <button 
                onClick={() => setShowCelebrateModal(true)}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white block px-3 py-2 rounded-md text-base font-medium text-center hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 w-full shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                🎉 Celebrate Me
              </button>
              <button 
                onClick={() => setShowJoinModal(true)}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white block px-3 py-2 rounded-md text-base font-medium text-center hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 w-full shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                Join Us
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showCelebrateModal && (
        <CelebrateMeModal isOpen={showCelebrateModal} onClose={() => setShowCelebrateModal(false)} />
      )}
      {showJoinModal && <JoinUsModal isOpen={showJoinModal} onClose={() => setShowJoinModal(false)} />}
      {showProfileModal && <MemberProfileModal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} />}
    </nav>
  );
};

export default Navbar;