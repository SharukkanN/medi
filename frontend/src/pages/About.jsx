import React from "react";
import { assets } from "../assets/assets";
import { FaShieldAlt, FaUserMd, FaHandHoldingHeart } from "react-icons/fa";

const About = () => {
  const features = [
    {
      icon: <FaUserMd className="w-6 h-6 text-white" />,
      title: "Online Specialist Consultation",
      description:
        "Connect with qualified Sri Lankan specialists online for fast, affordable, and private consultations.",
      color: "bg-gradient-to-r from-blue-500 to-indigo-500",
    },
    {
      icon: <FaShieldAlt className="w-6 h-6 text-white" />,
      title: "Confidential Sexual Health Support",
      description:
        "A private, non-judgmental service to help you address sensitive sexual health concerns safely.",
      color: "bg-gradient-to-r from-pink-500 to-rose-500",
    },
    {
      icon: <FaHandHoldingHeart className="w-6 h-6 text-white" />,
      title: "Health Assistant Services",
      description:
        "We take your family members to consultations, tests, and follow-ups while updating you throughout.",
      color: "bg-gradient-to-r from-green-500 to-teal-500",
    },
  ];

  return (
    <div className="relative min-h-screen px-4 sm:px-8 lg:px-16 py-16">

      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
          ABOUT <span className="text-indigo-600">US</span>
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg sm:text-xl leading-relaxed">
          We are a trusted digital healthcare platform for Sri Lankans—locally and abroad—providing fast, private, and reliable access to medical care.
        </p>
      </div>

      {/* Image + Main Description */}
      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <img
          className="w-full md:max-w-md rounded-3xl shadow-lg border border-gray-200"
          src={assets.about_image}
          alt="About Us"
        />

        <div className="flex-1 text-gray-700 space-y-6">
          <p>
            Our mission is to remove barriers that prevent people from seeking medical help—especially when concerns are sensitive or time-critical.
          </p>

          <p>
            Whether you are living in Sri Lanka or abroad, our platform connects you with experienced specialists for secure online consultations, offering clarity, guidance, and peace of mind.
          </p>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Private Sexual Health Support
            </h3>
            <p>
              We provide a discreet questionnaire and smart referral system to guide you to the correct specialist—urology, gynecology, dermatology, fertility, sexual medicine, or mental health—ensuring complete privacy and respect.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Health Assistant Services in Sri Lanka
            </h3>
            <p>
              For Sri Lankans working abroad, our Health Assistant Service ensures your loved ones receive the care they need. We accompany them to consultations, medical tests, and follow-ups while updating you throughout the process.
            </p>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          WHY <span className="text-indigo-600">CHOOSE US</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We combine privacy, convenience, and expert care to give you the safest healthcare experience.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4 p-8 rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer bg-white"
          >
            <div
              className={`w-16 h-16 flex items-center justify-center rounded-full ${feature.color} shadow-md mb-4`}
            >
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
            <p className="text-gray-600 text-center">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
          Our Promise
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-6 leading-relaxed">
          We are committed to compassionate, confidential, and professional healthcare support.  
          Whether you need online medical advice, private sexual health help, or assistance caring for family back home—  
          <b>we are here to make your life easier, safer, and healthier.</b>
        </p>

        <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-2xl shadow-lg hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 font-semibold">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default About;
