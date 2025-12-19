import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaUserMd, FaStethoscope, FaHeart, FaBrain, FaTooth, 
  FaMoon, FaSyringe, FaBone, FaChild, FaEye, FaSearch, FaTimes,
  FaClock, FaMapMarkerAlt
} from "react-icons/fa";


const dummyDoctors = [
  { doctor_id: 1, doctor_firstname: "John", doctor_lastname: "Doe", doctor_specialty: "General", doctor_experience: 10, doctor_image: "" },
  { doctor_id: 2, doctor_firstname: "Jane", doctor_lastname: "Smith", doctor_specialty: "Cardiology", doctor_experience: 15, doctor_image: "" },
  { doctor_id: 3, doctor_firstname: "Alice", doctor_lastname: "Brown", doctor_specialty: "Dentistry", doctor_experience: 8, doctor_image: "" },
  { doctor_id: 4, doctor_firstname: "Bob", doctor_lastname: "Johnson", doctor_specialty: "Neurology", doctor_experience: 12, doctor_image: "" },
  { doctor_id: 5, doctor_firstname: "Eve", doctor_lastname: "Davis", doctor_specialty: "Sleep", doctor_experience: 7, doctor_image: "" },
  { doctor_id: 6, doctor_firstname: "Charlie", doctor_lastname: "Wilson", doctor_specialty: "Orthopedic", doctor_experience: 9, doctor_image: "" },
  { doctor_id: 7, doctor_firstname: "Grace", doctor_lastname: "Lee", doctor_specialty: "Pediatrics", doctor_experience: 6, doctor_image: "" },
  { doctor_id: 8, doctor_firstname: "Henry", doctor_lastname: "Clark", doctor_specialty: "Ophthalmology", doctor_experience: 11, doctor_image: "" },
  { doctor_id: 9, doctor_firstname: "Ivy", doctor_lastname: "Martinez", doctor_specialty: "Dermatology", doctor_experience: 5, doctor_image: "" },
  { doctor_id: 10, doctor_firstname: "Jack", doctor_lastname: "Lewis", doctor_specialty: "Urology", doctor_experience: 14, doctor_image: "" },
];

const Services = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [activeFilter, setActiveFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(true);

  const categories = useMemo(() => [
    { name: "General", icon: FaUserMd, color: "bg-blue-500" },
    { name: "Cardiology", icon: FaHeart, color: "bg-red-500" },
    { name: "Neurology", icon: FaBrain, color: "bg-indigo-500" },
    { name: "Dentistry", icon: FaTooth, color: "bg-pink-500" },
    { name: "Sleep", icon: FaMoon, color: "bg-purple-500" },
    { name: "Orthopedic", icon: FaBone, color: "bg-yellow-500" },
    { name: "Pediatrics", icon: FaChild, color: "bg-green-500" },
    { name: "Ophthalmology", icon: FaEye, color: "bg-teal-500" },
    { name: "Dermatology", icon: FaSyringe, color: "bg-orange-500" },
    { name: "Urology", icon: FaStethoscope, color: "bg-cyan-500" },
  ], []);

  useEffect(() => {
    setDoctors(dummyDoctors);
    setFilteredDoctors(dummyDoctors);
  }, []);

  const handleFilter = (category) => {
    setActiveFilter(category);
    let filtered = category ? doctors.filter(doc => doc.doctor_specialty === category) : doctors;
    if (searchTerm) {
      filtered = filtered.filter(doc => 
        `${doc.doctor_firstname} ${doc.doctor_lastname}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.doctor_specialty.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredDoctors(filtered);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    let filtered = activeFilter ? doctors.filter(doc => doc.doctor_specialty === activeFilter) : doctors;
    if (term) {
      filtered = filtered.filter(doc =>
        `${doc.doctor_firstname} ${doc.doctor_lastname}`.toLowerCase().includes(term.toLowerCase()) ||
        doc.doctor_specialty.toLowerCase().includes(term.toLowerCase())
      );
    }
    setFilteredDoctors(filtered);
  };

  const getRating = () => (4.0 + Math.random()).toFixed(1);

  return (
    <div className="min-h-screen  py-8 px-4">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Medical Services</h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Browse through our experienced specialists and book appointments easily.
        </p>
        <div className="mt-6 max-w-md mx-auto relative">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search doctors by name or specialty..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg"
          />
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Browse by Specialty</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <button
                key={idx}
                onClick={() => handleFilter(cat.name)}
                className={`flex flex-col items-center p-4 rounded-xl border transition-all duration-300 ${
                  activeFilter === cat.name
                    ? `${cat.color} text-white border-transparent shadow-lg scale-105`
                    : "border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                <Icon className="text-2xl mb-2" />
                <span className="font-medium text-sm">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {activeFilter && (
          <div className="flex justify-center mt-4">
            <button
              onClick={() => handleFilter("")}
              className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-full border border-red-200 hover:bg-red-100 transition"
            >
              <FaTimes />
              Clear Filter
            </button>
          </div>
        )}
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaUserMd className="text-4xl text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No doctors found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          filteredDoctors.map((doc) => (
            <div
              key={doc.doctor_id}
              onClick={() => navigate(`/appointment/${doc.doctor_id}`)}
              className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 border border-gray-100"
            >
              <div className="relative w-full h-64 bg-indigo-50 flex items-center justify-center text-6xl text-indigo-400 font-bold">
                {doc.doctor_firstname[0]}{doc.doctor_lastname[0]}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                  Dr. {doc.doctor_firstname} {doc.doctor_lastname}
                </h3>
                <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full">
                  {doc.doctor_specialty}
                </span>

                <div className="space-y-2 mt-4">
                  <div className="flex items-center text-gray-600">
                    <FaClock className="mr-2 text-indigo-500" />
                    <span className="text-sm">{doc.doctor_experience} years experience</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-red-500" />
                    <span className="text-sm">Available today</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Services;
