import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setCaptchaLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="login-form bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="flex items-center mb-4">
          <input type="checkbox" id="terms" className="mr-2" />
          <label htmlFor="terms" className="text-sm text-gray-700">
            I agree to the Terms & Conditions
          </label>
        </div>

        <div className="flex items-center mb-6">
          {captchaLoading ? (
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2"></div>
          ) : (
            <input
              type="checkbox"
              checked={captchaChecked}
              onChange={(e) => setCaptchaChecked(e.target.checked)}
              className="mr-2"
            />
          )}
          <span className="text-sm text-gray-700">I am not a robot</span>
        </div>

        <div className="flex justify-center">
          <Link
            to={captchaChecked && username ? "/home" : "#"}
            state={{ username }}
            className="w-70 text-center px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition inline-block"
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}
