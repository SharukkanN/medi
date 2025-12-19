import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserPlus,
  FaClipboardList,
  FaQuestionCircle,
  FaFileMedical,
  FaLeaf,
  FaUserMd,
  FaCalendarCheck,
} from "react-icons/fa";

const steps = [
  { id: 1, title: "Register / Login", icon: <FaUserPlus /> },
  { id: 2, title: "Choose Checkup", icon: <FaClipboardList /> },
  { id: 3, title: "Answer 10 Questions", icon: <FaQuestionCircle /> },
  { id: 4, title: "Get Health Summary", icon: <FaFileMedical /> },
  { id: 5, title: "Select Ayurvedic / Western", icon: <FaLeaf /> },
  { id: 6, title: "View Doctor Profile", icon: <FaUserMd /> },
  { id: 7, title: "Book & Pay", icon: <FaCalendarCheck /> },
];

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative rounded-3xl px-6 sm:px-10 md:px-14 lg:px-20 py-20 my-20 overflow-hidden ">
     
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center mb-14 leading-snug relative z-10">
        Sexual Health Services –{" "}
        <span className="bg-gradient-to-r from-[#5f6FFF] to-[#fe7f6d] text-transparent bg-clip-text">
          7 Simple Steps
        </span>
      </h2>

      {/* Stepper */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 relative z-10">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            className="flex flex-col items-center text-center relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            {/* Circle */}
            <motion.div
              className="w-20 h-20 flex items-center justify-center rounded-full bg-white text-[#5f6FFF] text-2xl shadow-lg border-4 border-transparent bg-gradient-to-tr from-[#5f6FFF] to-[#feedd6] p-[2px]"
              whileHover={{ scale: 1.1, boxShadow: "0 0 25px #5f6FFF60" }}
            >
              <div className="w-full h-full flex items-center justify-center bg-white rounded-full">
                {step.icon}
              </div>
            </motion.div>

            {/* Title */}
            <p className="mt-3 text-sm sm:text-base font-medium text-gray-800 max-w-[140px]">
              {step.title}
            </p>

            {/* Connector line (desktop only) */}
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-10 left-[100%] w-20 border-t-2 border-dashed border-[#5f6FFF]/40"></div>
            )}
          </motion.div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-16 relative z-10">
        <motion.button
          onClick={() => {
            navigate("/login");
            scrollTo(0, 0);
          }}
          whileHover={{ scale: 1.08, boxShadow: "0 0 30px #5f6FFF60" }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-[#5f6FFF] to-[#fe7f6d] text-white font-semibold px-12 py-4 rounded-full shadow-lg transition"
        >
          Get Started
        </motion.button>
      </div>

      {/* Bubble Animations CSS */}
      <style>
        {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .animate-bounce-slow { animation: bounce-slow 6s infinite; }

          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 30s linear infinite; }

          @keyframes pulse-slow {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.5; }
          }
          .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        `}
      </style>
    </div>
  );
};

export default Banner;
