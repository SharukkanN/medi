import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaUserMd,
  FaStar,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSearch,
  FaFilter,
  FaTimes,
  FaClock,
  FaStethoscope,
  FaHeart,
  FaEye,
  FaBrain,
  FaLeaf,
  FaVenus,
  FaChild,
  FaTooth,
  FaBed,
  FaBone,
  FaBaby,
  FaHeartbeat,
} from "react-icons/fa";
import { getDoctors } from "../services/DoctorService";

const Doctors = () => {
  const { speciality } = useParams();
  const [doctors, setDoctors] = useState([]);
  const [filterDoc, setFilterDoc] = useState([]);
  const [activeFilter, setActiveFilter] = useState(speciality || "");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [imageErrors, setImageErrors] = useState({});
  const [mode, setMode] = useState("sexual"); // "sexual" or "general"
  const navigate = useNavigate();

  // 🩺 Specialist categories (Sexual Health)
  const sexualCategories = useMemo(
    () => [
      { name: "GP", icon: FaUserMd, color: "bg-blue-500", count: 0 },
      { name: "Urologist", icon: FaStethoscope, color: "bg-green-500", count: 0 },
      { name: "Gynecologist", icon: FaVenus, color: "bg-pink-500", count: 0 },
      { name: "Venereologist", icon: FaHeart, color: "bg-red-500", count: 0 },
      { name: "Fertility", icon: FaChild, color: "bg-purple-500", count: 0 },
      { name: "Psychologist", icon: FaBrain, color: "bg-indigo-500", count: 0 },
      { name: "Ayurvedic", icon: FaLeaf, color: "bg-emerald-500", count: 0 },
    ],
    []
  );

  // 💙 General doctors categories
  const generalCategories = useMemo(
    () => [
      { name: "Cardiology", icon: FaHeartbeat, color: "bg-rose-500", count: 0 },
      { name: "Neurology", icon: FaBrain, color: "bg-orange-500", count: 0 },
      { name: "Dentistry", icon: FaTooth, color: "bg-teal-500", count: 0 },
      { name: "Sleep", icon: FaBed, color: "bg-cyan-500", count: 0 },
      { name: "Orthopedic", icon: FaBone, color: "bg-yellow-500", count: 0 },
      { name: "Pediatrics", icon: FaBaby, color: "bg-pink-400", count: 0 },
    ],
    []
  );

  const categories = mode === "sexual" ? sexualCategories : generalCategories;

  // 🔄 Fetch doctors from backend
  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getDoctors();
      const data = response.data || [];
      setDoctors(data);

      let filtered = data;

      if (activeFilter) {
        filtered = data.filter(
          (doc) => doc.doctor_specialty === activeFilter
        );
      }

      // Apply search if already typed
      if (searchTerm) {
        filtered = filtered.filter(
          (doc) =>
            `${doc.doctor_firstname} ${doc.doctor_lastname}`
              .toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            doc.doctor_specialty
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
        );
      }

      setFilterDoc(filtered);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, searchTerm]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  // 🔍 Filter + search
  const applyFilter = (filter) => {
    setActiveFilter(filter);

    let filtered = doctors;

    if (filter) {
      filtered = doctors.filter(
        (doc) => doc.doctor_specialty === filter
      );
      navigate(`/doctors/${filter}`);
    } else {
      navigate("/doctors");
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (doc) =>
          `${doc.doctor_firstname} ${doc.doctor_lastname}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          doc.doctor_specialty
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    setFilterDoc(filtered);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    let filtered = activeFilter
      ? doctors.filter((doc) => doc.doctor_specialty === activeFilter)
      : doctors;

    if (term) {
      filtered = filtered.filter(
        (doc) =>
          `${doc.doctor_firstname} ${doc.doctor_lastname}`
            .toLowerCase()
            .includes(term.toLowerCase()) ||
          doc.doctor_specialty.toLowerCase().includes(term.toLowerCase())
      );
    }

    setFilterDoc(filtered);
  };

  const getRating = () => (4.0 + Math.random()).toFixed(1);

  // Handle image error → show initials instead of broken image
  const handleImageError = (doctorId) => {
    setImageErrors((prev) => ({
      ...prev,
      [doctorId]: true,
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Find Your Perfect Healthcare Provider
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Connect with experienced doctors and specialists in your area.
              Quality healthcare is just a click away.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-800 text-lg focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg"
              />
            </div>

            {/* 🔘 Mode Switch */}
            {/* <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => {
                  setMode("sexual");
                  setActiveFilter("");
                  setSearchTerm("");
                  setFilterDoc(doctors); // reset when switching modes
                }}
                className={`px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 ${
                  mode === "sexual"
                    ? "bg-indigo-600 shadow-lg"
                    : "bg-gray-400 hover:bg-gray-500"
                }`}
              >
                Sexual Health Doctors
              </button>
              <button
                onClick={() => {
                  setMode("general");
                  setActiveFilter("");
                  setSearchTerm("");
                  setFilterDoc(doctors); // reset when switching modes
                }}
                className={`px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 ${
                  mode === "general"
                    ? "bg-blue-600 shadow-lg"
                    : "bg-gray-400 hover:bg-gray-500"
                }`}
              >
                General Doctors
              </button>
            </div> */}
          </div>
        </div>
      </div>

      {/* Filter + Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Browse by Specialty
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg"
              >
                <FaFilter />
                Filters
              </button>
              <span className="text-gray-600">
                {filterDoc.length} doctors found
              </span>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className={`${showFilters || "hidden md:block"} space-y-4`}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {categories.map((cat, index) => {
                const IconComponent = cat.icon;
                return (
                  <button
                    key={index}
                    onClick={() => applyFilter(cat.name)}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-lg ${
                      activeFilter === cat.name
                        ? `${cat.color} text-white border-transparent shadow-lg transform scale-105`
                        : "border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50"
                    }`}
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <IconComponent className="text-2xl" />
                      <span className="font-medium text-sm">{cat.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {activeFilter && (
              <div className="flex justify-center">
                <button
                  onClick={() => applyFilter("")}
                  className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-full border border-red-200 hover:bg-red-100 transition-all"
                >
                  <FaTimes />
                  Clear Filter
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filterDoc.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaUserMd className="text-4xl text-gray-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                No doctors found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            filterDoc
              // Only show doctors whose specialty is in current mode's categories
              .filter((doc) =>
                categories.some(
                  (cat) => cat.name === doc.doctor_specialty
                )
              )
              .map((doc) => {
                const initials = `${doc.doctor_firstname?.[0] || ""}${
                  doc.doctor_lastname?.[0] || ""
                }`.toUpperCase();
                const hasImageError = imageErrors[doc.doctor_id];
                const hasImage = !!doc.doctor_image && !hasImageError;

                return (
                  <div
                    key={doc.doctor_id}
                    onClick={() =>
                      navigate(`/appointment/${doc.doctor_id}`)
                    }
                    className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 border border-gray-100"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden">
                      {hasImage ? (
                        <img
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                          src={doc.doctor_image}
                          alt={`Dr. ${doc.doctor_firstname}`}
                          onError={() => handleImageError(doc.doctor_id)}
                        />
                      ) : (
                        <div className="w-full h-64 bg-gradient-to-br from-indigo-100 to-blue-100 flex items-center justify-center text-4xl font-bold text-indigo-600">
                          {initials || <FaUserMd />}
                        </div>
                      )}

                      <div className="absolute top-4 right-4">
                        <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                          Available
                        </span>
                      </div>
                      <div className="absolute top-4 left-4">
                        <div className="bg-white/90 text-gray-800 text-sm font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                          <FaStar className="text-yellow-400 text-xs" />
                          {getRating()}
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600">
                        Dr. {doc.doctor_firstname} {doc.doctor_lastname}
                      </h3>
                      <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full mb-3">
                        {doc.doctor_specialty}
                      </span>

                      <div className="text-gray-600 text-sm space-y-2">
                        <div className="flex items-center">
                          <FaClock className="mr-2 text-indigo-500" />
                          {doc.doctor_experience} years experience
                        </div>
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="mr-2 text-red-500" />
                          Available today
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-gray-100">
                        <button className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all">
                          Book Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
