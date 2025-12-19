import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! We received your message.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative min-h-screen  py-16 px-4 sm:px-8 lg:px-16">
      {/* Decorative Floating Shapes */}
      <div className="absolute top-10 left-10 w-36 h-36 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-56 h-56 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-bounce"></div>

      {/* Hero Section */}
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-gray-900">
          Contact <span className="text-indigo-600">Us</span>
        </h1>
        <p className="text-gray-700 text-lg sm:text-xl max-w-2xl mx-auto">
          Have questions or need assistance? Our team is here to help. Reach out via the form or connect with us on social media.
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-600 text-white rounded-full hover:scale-110 transform transition">
            <FaFacebookF size={16} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-pink-500 text-white rounded-full hover:scale-110 transform transition">
            <FaInstagram size={16} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-700 text-white rounded-full hover:scale-110 transform transition">
            <FaLinkedinIn size={16} />
          </a>
        </div>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="text-white bg-indigo-600 p-3 rounded-lg shadow-md">
              <FaPhoneAlt />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">Phone</h2>
              <p className="text-gray-700">+94 123 456 789</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-white bg-green-500 p-3 rounded-lg shadow-md">
              <FaEnvelope />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">Email</h2>
              <p className="text-gray-700">support@mediplus.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-white bg-pink-500 p-3 rounded-lg shadow-md">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-1">Address</h2>
              <p className="text-gray-700">123 Medi Street, Colombo, Sri Lanka</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Send Us a Message</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-full font-semibold hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
