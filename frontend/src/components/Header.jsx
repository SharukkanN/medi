import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const HeroHeader = () => {
  const [openModal, setOpenModal] = useState(null); // null | "sexual" | "general"

  // Initialize the particle engine
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden ">
      {/* Particle Background */}
      <Particles
        id="tsparticles"
        className="absolute inset-0 -z-10"
        options={{
          fpsLimit: 60,
          particles: {
            color: { value: ["#5f6FFF", "#2DD4BF", "#A5B4FC"] },
            links: {
              enable: true,
              color: "#5f6FFF",
              distance: 130,
              opacity: 0.2,
            },
            move: { enable: true, speed: 1 },
            number: { value: 60 },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
      />

      {/* Hero Title */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.8 }}
        className="text-center mb-16 px-6 max-w-3xl"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#1e2a78] via-[#3b82f6] to-[#2DD4BF] text-transparent bg-clip-text leading-tight"
          transition={{ duration: 0.6 }}
        >
          Your Trusted Partner in Virtual Healthcare
        </motion.h1>

        
        
      </motion.div>

      {/* Two Health Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl px-6 mb-20">
        {/* Sexual Health */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#1e2a78] via-[#3b82f6] to-[#60a5fa] opacity-90 group-hover:opacity-100 transition-all" />
          <div className="relative p-10 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">Sexual Health</h2>
            <p className="text-white/90 text-sm leading-relaxed mb-8">
              Professional and discreet consultations for intimate well-being,
              emotional balance, and sexual wellness — handled with complete
              confidentiality and care.
            </p>

            {/* Explore Services */}
            <a
              href="/patient/questions"
              className="inline-block px-6 py-2 bg-white/20 border border-white/30 rounded-full text-white font-medium hover:bg-white/30 transition-all mr-3"
            >
              Explore Services
            </a>

            {/* Read More Button */}
            <button
              onClick={() => setOpenModal("sexual")}
              className="inline-block px-6 py-2 bg-white/20 border border-white/30 rounded-full text-white font-medium hover:bg-white/30 transition-all"
            >
              Read More
            </button>
          </div>
        </motion.div>

        {/* General Health */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.6 }}
          className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#2DD4BF] via-[#14b8a6] to-[#0d9488] opacity-90 group-hover:opacity-100 transition-all" />
          <div className="relative p-10 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">General Health</h2>
            <p className="text-white/90 text-sm leading-relaxed mb-8">
              Access trusted medical professionals for everyday health concerns,
              routine check-ups, and preventive care — all from the comfort of
              your home.
            </p>

            {/* Get Consultation */}
            <a
              href="/checkup/questions"
              className="inline-block px-6 py-2 bg-white/20 border border-white/30 rounded-full text-white font-medium hover:bg-white/30 transition-all mr-3"
            >
              Get Consultation
            </a>

            {/* Read More */}
            <button
              onClick={() => setOpenModal("general")}
              className="inline-block px-6 py-2 bg-white/20 border border-white/30 rounded-full text-white font-medium hover:bg-white/30 transition-all"
            >
              Read More
            </button>
          </div>
        </motion.div>
      </div>

      {/* ======================== MODALS ======================== */}

      {/* Sexual Health Modal */}
      {openModal === "sexual" && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-3xl w-full rounded-xl p-8 shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-4">
              Your Private & Safe Sexual Health Support Platform
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Sexual health is an important part of your overall wellbeing—but many people feel shy, uncomfortable, or worried about visiting a doctor in person. We understand this. That’s why we created a fully confidential online platform designed to help you get the right medical support with complete privacy and comfort.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              <b>What We Do</b> <br />
              Our platform allows you to discuss your sexual health concerns anonymously, safely, and without judgement.
Here’s how it works:
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              <b>Answer a Simple Questionnaire</b>  
              You will be guided through a private, secure questionnaire. It is easy to understand and takes only a few minutes. Your information will remain strictly confidential.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              <b>We Analyse Your Answers</b>  
              Based on your responses, our system identifies the most suitable medical speciality for your condition—such as urology, dermatology, gynaecology, sexual medicine, fertility specialists, or counselling services.
            </p>

             <p className="text-gray-700 leading-relaxed mb-4">
              <b>Direct Referral to the Right Specialist</b>  
              We connect you to the correct doctor or expert who can help you. This ensures you receive accurate advice and treatment without the stress of explaining sensitive issues face-to-face at the beginning.
            </p>

            {/* <p className="text-gray-700 leading-relaxed mb-4">
              <b>Why Choose Our Platform?</b>  
              We connect you to the correct doctor or expert who can help you. This ensures you receive accurate advice and treatment without the stress of explaining sensitive issues face-to-face at the beginning.
            </p> */}

            <p className="text-gray-700 leading-relaxed mb-4">
              <b>Your Comfort Comes First</b>  
              We believe everyone deserves access to reliable sexual health care—without fear, shame, or discomfort. Our goal is to make sexual health support easy, dignified, and completely private, so you can get the treatment you need with confidence.
            </p>

            <button
              onClick={() => setOpenModal(null)}
              className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* General Health Modal */}
      {openModal === "general" && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-3xl w-full rounded-xl p-8 shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-4">
              Your Trusted Online Specialist Consultation Platform
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Accessing quality healthcare should be simple, private, and affordable—no matter where you are in the world. Our platform is designed especially for Sri Lankans working abroad and anyone who prefers the convenience of online medical consultations.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              We connect you with the right specialist based on your health concerns through a smart, guided questionnaire. Our medical coordination team personally assists you to ensure you reach the most suitable doctor for your condition.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              <b>Through our secure online consultation system, you can:</b>  
              Speak directly with a Sri Lankan specialist from anywhere in the world

            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Whether you struggle to access specialists in your working country or simply prefer the privacy and comfort of an online service, we are here to support your health with trusted professionals and world-class care—whenever you need it.
            </p>

            <button
              onClick={() => setOpenModal(null)}
              className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroHeader;
