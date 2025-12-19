import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);

  const API_URL =
    "https://jeffrey-fraser-representation-estates.trycloudflare.com/api/users";

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Frontend validation
    if (!isChecked) {
      setError("You must agree to the Privacy & Policy");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_username: username,
          user_email: email,
          user_password: password,
          user_name: username,
        }),
      });

      // 🔥 SAFE RESPONSE HANDLING
      const text = await response.text();
      let data = {};

      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { message: "Server error. Please try again later." };
      }

      console.log("Server response:", data);

      if (!response.ok) {
        setError(data.message || "Failed to create account");
        return;
      }

      alert("Account created successfully!");
      navigate("/signin");
    } catch (err) {
      console.error("Network error:", err);
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="min-h-[88vh] flex items-center justify-center"
      >
        <div className="flex flex-col gap-4 p-8 min-w-[340px] sm:min-w-96 border rounded-xl shadow-lg text-sm text-zinc-600">
          <h1 className="text-2xl font-semibold">Create Account</h1>
          <p>Create an account to book an appointment</p>

          <input
            type="text"
            placeholder="Username"
            className="border rounded p-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="border rounded p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded p-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border rounded p-2"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mr-2"
            />
            <span
              onClick={() => setShowPolicy(true)}
              className="text-primary underline cursor-pointer"
            >
              I agree to Privacy & Policy
            </span>
          </div>

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white py-2 rounded-md"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/signin")}
              className="text-primary underline cursor-pointer"
            >
              Sign In
            </span>
          </p>
        </div>
      </form>

      {showPolicy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl max-w-md shadow-lg relative">
            <h2 className="text-xl font-bold mb-4">Privacy & Policy</h2>
            <p className="text-sm text-zinc-700">
              Your personal data is secure and protected.
            </p>
            <button
              onClick={() => setShowPolicy(false)}
              className="absolute top-3 right-3 font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SignUp;
