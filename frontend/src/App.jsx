import React from "react";
import { Route, Routes } from "react-router-dom";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // 👈 lightweight version, fast and easy

// User Pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Login from "./pages/SignUp";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import UserTypeSelection from "./pages/UserTypeSelection";
import QuestionsPage from "./pages/QuestionsPage";
import SignIn from "./pages/SignIn";
import Booking from "./pages/Booking";
import Services from "./pages/Services";
import Packages from "./pages/Packages";
import GeneralQuestion from "./pages/QuestionPageGeneral";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDashboardHome from "./pages/admin/Dashboard";
import AdminAppointments from "./pages/admin/Appointments";
import AdminUsers from "./pages/admin/Users";
import AdminSettings from "./pages/admin/Settings";
import AdminDoctor from "./pages/admin/AdminDoctors";

// Doctor Pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";


const App = () => {
  React.useEffect(() => {
    // Initialize particles engine correctly
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#5f6FFF] via-[#dfe3ff] to-[#5f6FFF] overflow-hidden">
      {/* Particles Background */}
      <Particles
        id="bubbles"
        options={{
          fpsLimit: 60,
          particles: {
            number: { value: 50, density: { enable: true, area: 800 } },
            color: { value: ["#5f6FFF", "#8b9bff", "#c7ceff"] },
            shape: { type: "circle" },
            opacity: {
              value: 0.5,
              random: true,
              animation: { enable: true, speed: 0.8, minimumValue: 0.1, sync: false },
            },
            size: {
              value: { min: 10, max: 40 },
              random: true,
              animation: { enable: true, speed: 2, minimumValue: 5, sync: false },
            },
            move: {
              enable: true,
              speed: 1.2,
              direction: "none",
              random: true,
              straight: false,
              outModes: { default: "bounce" },
              bounce: true,
            },
            links: { enable: false },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "bubble" },
              onClick: { enable: true, mode: "repulse" },
              resize: true,
            },
            modes: {
              bubble: { distance: 150, size: 20, duration: 2, opacity: 0.8 },
              repulse: { distance: 120, duration: 0.6 },
            },
          },
          detectRetina: true,
          background: { color: "transparent" },
        }}
        className="absolute inset-0 -z-10"
      />

      <Routes>
        {/* USER ROUTES */}
        <Route
          path="/*"
          element={
            <div className="relative z-10 mx-4 sm:mx-[2%]">
              <Navbar />
              <div className="pt-24">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/doctors" element={<Doctors />} />
                  <Route path="/doctors/:speciality" element={<Doctors />} />
                  <Route path="/signup" element={<Login />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/my-profile/:id" element={<MyProfile />} />
                  <Route path="/my-appointments" element={<MyAppointments />} />
                  <Route path="/appointment/:docId" element={<Appointment />} />
                  <Route path="/step1" element={<UserTypeSelection />} />
                  <Route path="/patient/questions" element={<QuestionsPage />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/booking" element={<Booking />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/checkup/packages" element={<Packages />} />
                  <Route path="/checkup/questions" element={<GeneralQuestion />} />
                </Routes>
              </div>
              <Footer />
            </div>
          }
        />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="dashboard" element={<AdminDashboardHome />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="doctors" element={<AdminDoctor />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* DOCTOR ROUTES */}
        <Route path="/doctor-panel/:id" element={<DoctorDashboard />}>
          <Route path="profile" element={<DoctorProfile />} />
          <Route path="appointments" element={<DoctorAppointments />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
