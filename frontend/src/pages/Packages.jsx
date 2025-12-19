import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaHeartbeat,
  FaMale,
  FaFemale,
  FaUserMd,
  FaStethoscope,
  FaClipboardList,
  FaTimes,
  FaSearch,
} from 'react-icons/fa';

// Packages data (6 sample packages)
const dummyPackages = [
  {
    id: 1,
    name: "Men's Full Body Checkup",
    category: 'Men',
    price: 12500,
    description: 'Comprehensive health checkup specially designed for men.',
    details: [
      'Blood Sugar (Fasting & PP)',
      'Lipid Profile',
      'Liver & Kidney Function Tests',
      'ECG & Chest X-ray',
      'Consultation with Physician',
    ],
  },
  {
    id: 2,
    name: "Women's Wellness Package",
    category: 'Women',
    price: 13500,
    description: "Specialized package to ensure women's health and hormonal balance.",
    details: [
      'Thyroid Profile',
      'Pap Smear',
      'Ultrasound Abdomen',
      'Lipid Profile',
      'Gynecologist Consultation',
    ],
  },
  {
    id: 3,
    name: 'Heart Health Checkup',
    category: 'General',
    price: 15000,
    description: 'For early detection of cardiac problems and risk factors.',
    details: [
      'ECG & 2D Echo',
      'Lipid Profile',
      'Cardiac Enzymes Test',
      'Blood Pressure & BMI Check',
      'Cardiologist Consultation',
    ],
  },
  {
    id: 4,
    name: 'Executive Health Checkup',
    category: 'General',
    price: 17500,
    description: 'A complete health check for busy professionals.',
    details: [
      'CBC & Urine Test',
      'Liver & Kidney Function Tests',
      'X-ray & ECG',
      'Eye & ENT Screening',
      'Doctor Consultation',
    ],
  },
  {
    id: 5,
    name: 'Diabetes Care Package',
    category: 'General',
    price: 11000,
    description: 'Focused package to monitor and manage diabetes effectively.',
    details: [
      'Fasting & Postprandial Blood Sugar',
      'HbA1c Test',
      'Urine Routine',
      'Kidney Function Test',
      'Endocrinologist Consultation',
    ],
  },
  {
    id: 6,
    name: "Women's Advanced Health Check",
    category: 'Women',
    price: 16500,
    description: 'Complete wellness check covering reproductive and hormonal health.',
    details: [
      'Mammogram or Breast Ultrasound',
      'Thyroid Profile',
      'Pelvic Scan',
      'Vitamin D & B12',
      'Gynecologist Consultation',
    ],
  },
];

// Simple accessible modal (no external deps)
function Modal({ open, onClose, children, labelId }) {
  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Lock body scroll when modal open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      // focus the close button when opened
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-auto max-h-[90vh]">
        <div className="flex justify-end p-4">
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <FaTimes />
          </button>
        </div>

        <div className="px-8 pb-8">{children}</div>
      </div>
    </div>
  );
}

const Packages = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filters = useMemo(
    () => [
      { name: 'All', icon: FaClipboardList },
      { name: 'Men', icon: FaMale },
      { name: 'Women', icon: FaFemale },
      { name: 'General', icon: FaUserMd },
    ],
    []
  );

  useEffect(() => {
    setPackages(dummyPackages);
    setFilteredPackages(dummyPackages);
  }, []);

  useEffect(() => {
    // apply filter + search together
    const f = packages.filter((p) => {
      const passFilter = activeFilter === 'All' || activeFilter === '' ? true : p.category === activeFilter;
      const passSearch =
        searchTerm.trim() === '' ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());
      return passFilter && passSearch;
    });
    setFilteredPackages(f);
  }, [packages, activeFilter, searchTerm]);

  const openPackage = (pkg) => setSelectedPackage(pkg);
  const closePackage = () => setSelectedPackage(null);

  const confirmBooking = (pkg) => {
    // example: navigate to booking page
    // you can replace this with real booking flow or open a booking modal
    navigate(`/booking/${pkg.id}`);
  };

  return (
    <div className="min-h-screen py-8 px-4 ">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">Health Checkup Packages</h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Explore curated health packages — filter by target group and book online.</p>

        <div className="mt-6 max-w-md mx-auto relative">
          <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search packages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Filter by Category</h2>
        <div className="flex gap-3 flex-wrap">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const active = activeFilter === filter.name;
            return (
              <button
                key={filter.name}
                onClick={() => setActiveFilter(filter.name)}
                className={`flex items-center gap-3 px-4 py-2 rounded-full border transition ${
                  active ? 'bg-blue-600 text-white shadow' : 'bg-white text-gray-700 border-gray-200 hover:bg-blue-50'
                }`}
              >
                <Icon />
                <span className="font-medium">{filter.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPackages.length === 0 ? (
          <div className="col-span-full text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No packages found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              onClick={() => openPackage(pkg)}
              className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 border border-gray-100"
            >
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white text-center">
                <FaStethoscope className="text-4xl mx-auto mb-2" />
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                <p className="mt-2 text-sm opacity-90">{pkg.category}</p>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4">{pkg.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold text-blue-700">Rs. {pkg.price.toLocaleString()}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      confirmBooking(pkg);
                    }}
                    className="ml-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Modal: package details */}
      <Modal open={!!selectedPackage} onClose={closePackage} labelId="pkg-title">
        {selectedPackage && (
          <div>
            <h2 id="pkg-title" className="text-2xl font-bold text-blue-700 mb-2">{selectedPackage.name}</h2>
            <p className="text-gray-600 mb-4">{selectedPackage.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h4 className="font-semibold mb-2">What this package includes</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {selectedPackage.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Price & Booking</h4>
                <p className="text-xl font-semibold text-blue-800 mb-4">Rs. {selectedPackage.price.toLocaleString()}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      // quick in-modal booking action — redirect to booking page
                      confirmBooking(selectedPackage);
                    }}
                    className="flex-1 bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-lg font-semibold hover:from-green-700 transition"
                  >
                    Book & Continue
                  </button>

                  <button
                    onClick={closePackage}
                    className="flex-1 border border-gray-200 py-3 rounded-lg font-semibold hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>

            <hr className="my-4" />
            <p className="text-sm text-gray-500">Note: Tests and consultations are subject to doctor's discretion and availability. Prices may vary.</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Packages;
