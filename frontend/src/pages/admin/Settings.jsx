// src/pages/admin/Settings.jsx
import React, { useEffect, useState } from "react";
import {
  User,
  Phone,
  Clock,
  Briefcase,
  AlertTriangle,
  Pill,
  MapPin,
  Stethoscope,
  ListOrdered,
  Loader2,
  Inbox,
  CalendarDays,
} from "lucide-react"; // Import icons from lucide-react

const Settings = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper function for fetching data
  const fetchSubmissions = async () => {
    try {
      // Simulate data fetch delay for a better loading experience
      // await new Promise(resolve => setTimeout(resolve, 1000));
      const res = await fetch("https://jeffrey-fraser-representation-estates.trycloudflare.com/api/general");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      
      // Add a dummy date for better visualization, assuming a 'timestamp' or 'created_at' field exists in the real backend data
      const dataWithDates = data.map((sub, index) => ({
        ...sub,
        // Mocking a creation date
        created_at: new Date(Date.now() - index * 86400000).toISOString(),
      }));
      
      setSubmissions(dataWithDates);
    } catch (err) {
      console.error("Error fetching submissions:", err);
      // Optional: set an error state here
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  // Function to format the date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 text-[#5F6FFF] animate-spin mb-3" />
        <p className="text-lg text-gray-600 font-medium">Loading submissions...</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 min-h-screen ">
      <header className="mb-8 border-b pb-4">
        <h1 className="text-4xl font-extrabold text-[#5F6FFF] flex items-center">
          <Inbox className="w-8 h-8 mr-3 text-indigo-500" />
          Admin: Submitted Questions
        </h1>
        <p className="text-gray-500 mt-2">
          Review and manage all user health question submissions.
        </p>
      </header>

      {submissions.length === 0 ? (
        <div className="text-center p-10 bg-white rounded-xl shadow-md">
          <p className="text-xl text-gray-500">
            <Inbox className="inline w-6 h-6 mr-2 mb-1" />
            No submissions yet. The inbox is empty.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {submissions.map((sub) => (
            <div
              key={sub.g_id}
              className="bg-white rounded-2xl shadow-xl p-6 transition duration-300 hover:shadow-2xl border border-gray-100 flex flex-col"
            >
              {/* Submission Header */}
              <div className="flex justify-between items-start border-b pb-3 mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Submission ID: <span className="text-[#5F6FFF]">#{sub.g_id}</span>
                </h2>
                {/* <p className="text-sm text-gray-500 flex items-center">
                  <CalendarDays className="w-4 h-4 mr-1" />
                  {formatDate(sub.created_at)}
                </p> */}
              </div>

              {/* Contact Information */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-gray-700">
                  <User className="w-5 h-5 mr-3 text-indigo-400" />
                  <strong>Full Name:</strong>
                  <span className="ml-2 font-semibold">{sub.g_name}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Phone className="w-5 h-5 mr-3 text-indigo-400" />
                  <strong>Mobile:</strong>
                  <span className="ml-2">{sub.g_mobile}</span>
                </div>
              </div>

              <hr className="my-2 border-dashed" />

              {/* Health Questions Grid */}
              <div className="space-y-4 pt-2 flex-grow">
                {/* Q1: Main Health Issue */}
                <QuestionItem
                  icon={Briefcase}
                  label="1. Main Health Issue"
                  value={sub.g_q1}
                  color="text-red-600"
                />

                {/* Q2: Problem Duration */}
                <QuestionItem
                  icon={Clock}
                  label="2. Duration"
                  value={sub.g_q2}
                  color="text-amber-600"
                />

                {/* Q3: Problem Seriousness */}
                <QuestionItem
                  icon={AlertTriangle}
                  label="3. Seriousness"
                  value={sub.g_q3}
                  color="text-fuchsia-600"
                />

                {/* Q4: Ongoing Conditions */}
                <QuestionItem
                  icon={Pill}
                  label="4. Ongoing Conditions"
                  value={
                    Array.isArray(sub.g_q4)
                      ? sub.g_q4.join(", ")
                      : sub.g_q4 || "None reported"
                  }
                  color="text-cyan-600"
                />

                {/* Q5: Shown to Doctor */}
                <QuestionItem
                  icon={Stethoscope}
                  label="5. Seen Doctor Before"
                  value={sub.g_q5}
                  color="text-green-600"
                />

                {/* Q6: Taking Medicines */}
                <QuestionItem
                  icon={ListOrdered}
                  label="6. Taking Medicines"
                  value={sub.g_q6}
                  color="text-purple-600"
                />

                {/* Q7: Current Location */}
                <QuestionItem
                  icon={MapPin}
                  label="7. Current Location"
                  value={sub.g_q7}
                  color="text-blue-600"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Component for a single question item to keep the main component clean
const QuestionItem = ({ icon: Icon, label, value, color }) => (
  <div className="text-sm">
    <div className="flex items-center font-medium text-gray-600 mb-1">
      <Icon className={`w-4 h-4 mr-2 ${color}`} />
      {label}:
    </div>
    <p className="ml-6 text-gray-800 bg-gray-50 p-2 rounded-lg border border-gray-100">
      {value || "N/A"}
    </p>
  </div>
);

export default Settings;