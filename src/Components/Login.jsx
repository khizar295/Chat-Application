import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [captchaText, setCaptchaText] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  useEffect(() => {
    setCaptchaText(generateCaptcha());
  }, []);

  const isCaptchaValid = userCaptcha === captchaText;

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

        <div className="mb-6 text-center">
          <div className="inline-block bg-gray-200 rounded-md px-4 py-2 mb-2 font-mono text-lg tracking-widest select-none">
            {captchaText}
          </div>
          <input
            type="text"
            placeholder="Enter the captcha"
            value={userCaptcha}
            onChange={(e) => setUserCaptcha(e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex justify-center">
          <Link
            to={isCaptchaValid && username ? "/home" : "#"}
            state={{ username }}
            className={`w-70 text-center px-6 py-2 text-white rounded-md transition inline-block ${
              isCaptchaValid && username
                ? "bg-blue-500 hover:bg-blue-600"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}
