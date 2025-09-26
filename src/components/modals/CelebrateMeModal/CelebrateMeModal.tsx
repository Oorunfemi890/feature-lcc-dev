"use client"; 
import React, { useState } from "react";
import Modal from "@components/common/Modal/Modal";
import { CommonModalProps } from "@interface";

const CelebrateMeModal = ({ isOpen, onClose }:CommonModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    celebrationType: '',
    date: '',
    message: '',
    contact: ''
  });

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Celebration Registration:', formData);
    alert('🎉 Your celebration has been registered! We\'ll contact you soon.');
    onClose();
    setFormData({ name: '', celebrationType: '', date: '', message: '', contact: '' });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🎉 Celebrate With Us!">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Celebration Type *</label>
          <select
            required
            value={formData.celebrationType}
            onChange={(e) => setFormData({...formData, celebrationType: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          >
            <option value="">Select celebration type</option>
            <option value="birthday">Birthday</option>
            <option value="baptism">Baptism</option>
            <option value="wedding">Wedding Anniversary</option>
            <option value="graduation">Graduation</option>
            <option value="newborn">New Born</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Celebration Date *</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
          <input
            type="tel"
            required
            value={formData.contact}
            onChange={(e) => setFormData({...formData, contact: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
            placeholder="Your phone number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Special Message (Optional)</label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 h-20 resize-none"
            placeholder="Any special message or details..."
          />
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all duration-200 hover:scale-105 transform"
          >
            🎉 Register
          </button>
        </div>
      </form>
    </Modal>
  );
};


export default CelebrateMeModal