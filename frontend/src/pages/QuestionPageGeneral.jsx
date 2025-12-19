import React, { useState } from "react";

// The initial state for the form fields
const initialState = {
  g_q1: "",
  g_q2: "",
  g_q3: "",
  g_q4: [], // Multi-select array
  g_q5: "",
  g_q6: "",
  g_q7: "",
  g_name: "",
  g_mobile: "",
};

// --- Form Input Components (Helper) ---

// Component for a single-select button
const SingleSelectButton = ({ item, selectedValue, onClick }) => (
  <button
    key={item}
    onClick={onClick}
    className={`block w-full text-left px-4 py-3 mb-2 border rounded-xl transition-colors duration-200 
      ${
        selectedValue === item
          ? "bg-blue-600 text-white shadow-md hover:bg-blue-700"
          : "bg-gray-100 hover:bg-gray-200 text-gray-800"
      }`}
  >
    {item}
  </button>
);

// Component for a multi-select button (toggle)
const MultiSelectButton = ({ item, selectedValues, onClick }) => (
  <button
    key={item}
    onClick={onClick}
    className={`block w-full text-left px-4 py-3 mb-2 border rounded-xl transition-colors duration-200
      ${
        selectedValues.includes(item)
          ? "bg-blue-600 text-white shadow-md hover:bg-blue-700"
          : "bg-gray-100 hover:bg-gray-200 text-gray-800"
      }`}
  >
    {item}
  </button>
);

// Component for a standard text input
const TextInput = ({ placeholder, onChange }) => (
  <input
    type="text"
    className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow"
    placeholder={placeholder}
    onChange={onChange}
  />
);

// --- Main Page Component ---
const SmartQuestionsPage = () => {
  const [form, setForm] = useState(initialState);
  const [success, setSuccess] = useState(false);

  // Helper to handle any state update (for text inputs and 'Other' fields)
  const handleInput = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // Handle single-choice selections
  const handleSingle = (key, value) => {
    // If the value is "Other" or "Yes" (and requires a text input),
    // we only set the key to that value, and the text input handler
    // will update the state with the actual text later.
    if (value === "Other" || value === "Yes") {
      setForm({ ...form, [key]: value });
    } else {
      setForm({ ...form, [key]: value });
    }
  };

  // Handle multi-choice selections (checkbox-like behavior)
  const handleMulti = (key, value) => {
    const current = form[key];

    // Toggle the "None of these" option: if selected, it clears all others.
    if (value === "None of these") {
      setForm({ ...form, [key]: current.includes(value) ? [] : [value] });
    } else if (current.includes("None of these")) {
      // If any other option is selected, unselect "None of these"
      setForm({ ...form, [key]: [value] });
    } else {
      // Standard toggle
      if (current.includes(value)) {
        setForm({ ...form, [key]: current.filter((v) => v !== value) });
      } else {
        setForm({ ...form, [key]: [...current, value] });
      }
    }
  };

  // Submit Logic
  const handleSubmit = async () => {
    // Basic validation for required fields
    if (!form.g_name || !form.g_mobile || !form.g_q1) {
      alert("Please complete all required fields (Question 1, Name, and Mobile).");
      return;
    }

    // Prepare data for submission
    const dataToSubmit = {
        ...form,
        // Ensure g_q1 uses the text input value if 'Other' was selected.
        // If g_q1 is still "Other", it means the user selected "Other" but didn't type anything.
        g_q1: form.g_q1 === 'Other' && form.g_q1_text ? form.g_q1_text : form.g_q1,
        // Similar check for g_q6 and g_q7 if they have text inputs
        g_q6: form.g_q6 === 'Yes' && form.g_q6_text ? form.g_q6_text : form.g_q6,
        g_q7: form.g_q7 === 'Abroad' && form.g_q7_text ? form.g_q7_text : form.g_q7,
    }

    try {
      // console.log("Submitting data:", dataToSubmit); // For testing
      const res = await fetch("https://jeffrey-fraser-representation-estates.trycloudflare.com/api/general", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSubmit),
      });

      if (res.ok) {
        setSuccess(true);

        // Redirect after 2 seconds
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      } else {
        alert("Error submitting form. Status: " + res.status);
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Network error. Could not reach the server.");
    }
  };

  // --- Success Message Page ---
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 ">
        <div className="bg-green-100 p-10 rounded-2xl shadow-xl text-center max-w-sm w-full border-4 border-green-300">
          <svg
            className="w-16 h-16 text-green-500 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <h2 className="text-2xl font-bold text-green-700 mb-3">
            Submitted Successfully!
          </h2>
          <p className="text-green-600 text-md">
            Our assistant will contact you soon.
          </p>
        </div>
      </div>
    );
  }

  // --- Form Page ---
  return (
    <div className="min-h-screen p-6 py-12 flex justify-center ">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-2xl space-y-10 border-t-4 border-blue-600">
        <h1 className="text-3xl font-extrabold text-gray-800 border-b pb-4">
          General Health Questionnaire
        </h1>

        {/* Q1: Main Health Issue */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            1. What is your main health issue? <span className="text-red-500">*</span>
          </h3>
          {[
            "Fever, cough, cold",
            "Headache or dizziness",
            "Chest pain, fast heartbeat, breathing trouble",
            "Stomach or digestion problem",
            "Kidney or urine problem",
            "Diabetes, blood pressure, thyroid",
            "Joint, back, or muscle pain",
            "Skin, hair, or allergy problem",
            "Sexual health concern",
            "Stress, anxiety, or sleep problem",
            "Women’s health (periods, pregnancy)",
            "Men’s health",
            "Eye or vision problem",
            "Ear / nose / throat problem",
            "Other",
          ].map((item) => (
            <SingleSelectButton
              key={item}
              item={item}
              selectedValue={form.g_q1}
              onClick={() => handleSingle("g_q1", item)}
            />
          ))}

          {form.g_q1 === "Other" && (
            <TextInput
              placeholder="Type your issue..."
              onChange={(e) => handleInput("g_q1_text", e.target.value)}
            />
          )}
        </div>

        {/* Q2: Duration */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            2. How long have you had this problem?
          </h3>
          {["Less than 1 week", "1–4 weeks", "1–6 months", "More than 6 months"].map((item) => (
            <SingleSelectButton
              key={item}
              item={item}
              selectedValue={form.g_q2}
              onClick={() => handleSingle("g_q2", item)}
            />
          ))}
        </div>

        {/* Q3: Seriousness */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            3. How serious is the problem?
          </h3>
          {[
            "Mild (not very disturbing)",
            "Moderate (disturbs at times)",
            "Severe (affects daily activities)",
            "Emergency-type symptoms",
          ].map((item) => (
            <SingleSelectButton
              key={item}
              item={item}
              selectedValue={form.g_q3}
              onClick={() => handleSingle("g_q3", item)}
            />
          ))}
        </div>

        {/* Q4: Ongoing Conditions (Multi-select) */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            4. Do you have any of these ongoing conditions?
          </h3>
          {[
            "Diabetes",
            "High blood pressure",
            "High cholesterol",
            "Heart disease",
            "Asthma",
            "Thyroid issues",
            "Kidney disease",
            "None of these",
          ].map((item) => (
            <MultiSelectButton
              key={item}
              item={item}
              selectedValues={form.g_q4}
              onClick={() => handleMulti("g_q4", item)}
            />
          ))}
        </div>

        {/* Q5: Doctor Consultation */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            5. Have you shown this issue to a doctor before?
          </h3>
          {["Yes", "No"].map((item) => (
            <SingleSelectButton
              key={item}
              item={item}
              selectedValue={form.g_q5}
              onClick={() => handleSingle("g_q5", item)}
            />
          ))}
        </div>

        {/* Q6: Taking Medicines */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            6. Are you taking any medicines now?
          </h3>
          <SingleSelectButton
            item="No"
            selectedValue={form.g_q6}
            onClick={() => handleSingle("g_q6", "No")}
          />
          <SingleSelectButton
            item="Yes (type names below)"
            selectedValue={form.g_q6}
            onClick={() => handleSingle("g_q6", "Yes")}
          />

          {form.g_q6 === "Yes" && (
            <TextInput
              placeholder="Enter medicine names..."
              onChange={(e) => handleInput("g_q6_text", e.target.value)}
            />
          )}
        </div>

        {/* Q7: Location */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">7. Where are you now?</h3>
          <SingleSelectButton
            item="Sri Lanka"
            selectedValue={form.g_q7}
            onClick={() => handleSingle("g_q7", "Sri Lanka")}
          />
          <SingleSelectButton
            item="Working abroad (type country name)"
            selectedValue={form.g_q7}
            onClick={() => handleSingle("g_q7", "Abroad")}
          />

          {form.g_q7 === "Abroad" && (
            <TextInput
              placeholder="Enter country..."
              onChange={(e) => handleInput("g_q7_text", e.target.value)}
            />
          )}
        </div>

        {/* Name */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            8. Full Name <span className="text-red-500">*</span>
          </h3>
          <TextInput
            placeholder="Your name"
            onChange={(e) => handleInput("g_name", e.target.value)}
          />
        </div>

        {/* Mobile */}
        <div>
          <h3 className="text-lg font-bold mb-4 text-gray-700">
            9. Mobile Number <span className="text-red-500">*</span>
          </h3>
          <TextInput
            placeholder="07XXXXXXXX"
            onChange={(e) => handleInput("g_mobile", e.target.value)}
          />
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full py-4 mt-8 bg-blue-600 text-white text-xl font-bold rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-lg"
        >
          Submit Consultation Request
        </button>
      </div>
    </div>
  );
};

export default SmartQuestionsPage;