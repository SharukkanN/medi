import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Helper: safely parse JSON, return null if not JSON
  const safeParseJSON = async (response) => {
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      try {
        return await response.json();
      } catch (e) {
        console.warn("Failed to parse JSON:", e);
        return null;
      }
    } else {
      // Not JSON (likely HTML error page)
      const text = await response.text().catch(() => "");
      console.warn("Non-JSON response:", text.slice(0, 200));
      return null;
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ Admin login (hardcoded)
      if (username === "Admin10" && password === "Admin10") {
        setLoading(false);
        navigate("/admin/appointments");
        return;
      }

      // ---------- 1) Try normal USER login ----------
      let response = await fetch("https://jeffrey-fraser-representation-estates.trycloudflare.com/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      let data = await safeParseJSON(response);

      if (response.ok && data?.user) {
        // Successful normal user login
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        window.dispatchEvent(new Event("storage"));
        setLoading(false);
        navigate(`/my-profile/${data.user.user_id}`);
        return;
      }

      // If user login failed with 401 → invalid credentials (for user)
      if (response.status === 401) {
        // We will still try doctor login below
        console.info("User login failed with 401, trying doctor login…");
      } else if (response.status >= 500) {
        // Server error on user login – no point trying doctor login usually
        setLoading(false);
        setError(
          data?.message ||
            "Server error during user login. Please try again later."
        );
        return;
      }

      // ---------- 2) Try DOCTOR login ----------
      response = await fetch("https://jeffrey-fraser-representation-estates.trycloudflare.com/api/doctor/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctor_username: username,
          doctor_password: password,
        }),
      });

      data = await safeParseJSON(response);

      if (response.ok && data?.doctor) {
        // Successful doctor login
        localStorage.setItem("doctor", JSON.stringify(data.doctor));
        localStorage.setItem("doctorToken", data.token);
        window.dispatchEvent(new Event("storage"));
        setLoading(false);
        navigate(`/doctor-panel/${data.doctor.doctor_id}/profile`);
        return;
      }

      // Doctor login failed
      if (response.status === 404) {
        // Route not found => backend does not have /api/doctor/login
        setError(
          "Doctor login endpoint (/api/doctor/login) not found. Please check your backend routes."
        );
      } else if (response.status === 401) {
        setError(data?.message || "Invalid username or password");
      } else {
        setError(
          data?.message ||
            `Doctor login failed (status ${response.status}). Please try again.`
        );
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="min-h-[88vh] flex items-center justify-center"
      onSubmit={onSubmitHandler}
    >
      <div className="flex flex-col gap-4 items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
        <p className="text-2xl font-semibold">Sign In</p>
        <p>Please enter your username and password</p>

        <div className="w-full">
          <p>Username</p>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border border-zinc-300 rounded w-full p-2 mt-1"
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

        <button
          type="submit"
          className="bg-primary text-white w-full py-2 rounded-md text-base mt-2"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        <p className="text-sm text-zinc-600 mt-2">
          Don't have an account?{" "}
          <span
            className="text-primary underline cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Register
          </span>
        </p>
      </div>
    </form>
  );
};

export default SignIn;
