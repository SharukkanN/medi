import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserSecret,
  FaHeartbeat,
  FaShieldAlt,
  FaQuestion,
  FaSmile,
  FaUserMd,
} from "react-icons/fa";

const features = [
  {
    title: "Confidential Support",
    desc: "Access discreet and private support anytime, ensuring your privacy is fully protected.",
    icon: <FaUserSecret />,
    color: "from-[#5f6FFF] to-[#8098ff]",
  },
  {
    title: "Quick Risk Checker",
    desc: "Answer a few questions to assess your risk and get recommendations instantly.",
    icon: <FaHeartbeat />,
    color: "from-[#fe7f6d] to-[#feedd6]",
  },
  {
    title: "Safe Practices",
    desc: "Learn proven methods for protection, contraception, and maintaining safe intimacy.",
    icon: <FaShieldAlt />,
    color: "from-[#5f6FFF] to-[#feedd6]",
  },
  {
    title: "Myth vs Fact",
    desc: "Clear up common misconceptions around sexual health with expert-backed insights.",
    icon: <FaQuestion />,
    color: "from-[#fca311] to-[#ffd89e]",
  },
  {
    title: "Emotional Wellness",
    desc: "Explore the connection between intimacy and mental health for holistic wellbeing.",
    icon: <FaSmile />,
    color: "from-[#34d399] to-[#a7f3d0]",
  },
  {
    title: "Doctor Consultation",
    desc: "Easily connect with specialized doctors online or in-person for personalized care.",
    icon: <FaUserMd />,
    color: "from-[#5f6FFF] to-[#fe7f6d]",
  },
];

const SpecialityMenu = () => {
  const navigate = useNavigate();

  return (
    <div className="py-20 px-6 md:px-12  rounded-3xl relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT: Title & Description */}
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#1e2a78] leading-tight">
          Sexual Health Awareness <span className="text-[#5f6FFF]">& Tools</span>
        </h1>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-8">
            Empower yourself with reliable resources, quick self-assessments,
            and expert guidance for safe and healthy living. Learn, assess, and
            connect with experts — all in one secure space.
          </p>
          <button
            onClick={() => navigate("/signin")}
            className="bg-gradient-to-r from-[#5f6FFF] to-[#fe7f6d] text-white px-8 py-3 rounded-full font-semibold text-base hover:shadow-lg transition"
          >
            Explore Services
          </button>
        </div>

        {/* RIGHT: Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border border-gray-100"
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full text-white text-2xl bg-gradient-to-br ${item.color} shadow-md mb-4 group-hover:scale-110 transition`}
              >
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Floating Animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
          .group:hover {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default SpecialityMenu;
