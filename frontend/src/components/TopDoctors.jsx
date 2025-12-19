import React from "react";
import { motion } from "framer-motion";
import {
  FaUserMd,
  FaHeartbeat,
  FaBaby,
  FaStethoscope,
  FaHospitalUser,
  FaUserFriends,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // <-- Added for navigation

// 🔥 Your WhatsApp Number (NO + sign)
const WHATSAPP_NUMBER = "94771234567";

const userTypes = [
  {
    title: "General Consultant",
    desc: "Talk to a general consultant for initial diagnosis and guidance.",
    icon: <FaUserFriends className="text-4xl text-[#2DD4BF]" />,
  },
  {
    title: "Specialist Consultation",
    desc: "Connect with top specialists for expert treatments.",
    icon: <FaUserMd className="text-4xl text-[#5f6FFF]" />,
  },
  {
    title: "General Checkup",
    desc: "Routine health checkups to keep you in perfect condition.",
    icon: <FaHeartbeat className="text-4xl text-[#ff3366]" />,
  },
  {
    title: "Fertility Checkup",
    desc: "Advanced fertility evaluations with trusted professionals.",
    icon: <FaBaby className="text-4xl text-[#FEA36D]" />,
  },
  {
    title: "Fertility Consultant",
    desc: "Consult fertility experts for planning and treatments.",
    icon: <FaStethoscope className="text-4xl text-[#8B5CF6]" />,
  },
  {
    title: "Health Assessment",
    desc: "Comprehensive body health analysis tailored for you.",
    icon: <FaHospitalUser className="text-4xl text-[#22C55E]" />,
  },
];

const TopDoctors = () => {
  const navigate = useNavigate(); // <-- Hook to navigate

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-24 py-20 relative overflow-hidden">
      
      {/* Left Side - Cards */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:w-[50%] lg:w-[45%] z-10"
      >
        {userTypes.map((type, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 200 }}
            onClick={() =>
              window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=Hi,%20I%20want%20to%20know%20about%20${encodeURIComponent(
                  type.title
                )}`,
                "_blank"
              )
            }
            className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all flex flex-col items-start gap-3"
          >
            {type.icon}
            <h3 className="text-lg font-semibold text-[#1e2a78]">{type.title}</h3>
            <p className="text-sm text-gray-600 leading-snug">{type.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Right Side - Title + Subtitle */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="md:w-[50%] lg:w-[45%] mt-12 md:mt-0 flex flex-col items-end justify-center text-right z-10 md:pl-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#1e2a78] leading-tight">
          Your <span className="text-[#5f6FFF]">Trusted Health Experts</span>
        </h1>
        <p className="mt-6 text-gray-700 text-lg max-w-md">
          Explore our range of specialists and services designed to care for
          your complete well-being — from consultation to treatment.
        </p>

        {/* Button → navigates to /signin */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-8 px-8 py-3 bg-[#5f6FFF] text-white font-semibold rounded-xl shadow-lg hover:bg-[#4b58e2] transition-all"
          onClick={() => navigate("/signin")}
        >
          Find Your Doctor
        </motion.button>
      </motion.div>
    </div>
  );
};

export default TopDoctors;
