import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-white font-sans relative">
      {/* Coinbase Logo */}
      <div className="absolute top-6 left-6">
        <Link to="/">
          <svg
            width="28"
            height="28"
            viewBox="0 0 1024 1024"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M512.147 692C412.697 692 332.147 611.45 332.147 512C332.147 412.55 412.697 332 512.147 332C601.247 332 675.547 396.95 690.047 481H854.047C838.347 311.1 694.497 180 512.147 180C328.897 180 180.147 328.75 180.147 512C180.147 695.25 328.897 844 512.147 844C694.497 844 838.347 712.9 854.047 543H690.047C675.547 627.05 601.247 692 512.147 692Z"
              fill="white"
            />
          </svg>
        </Link>
      </div>

      {/* Centered Form */}
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-[400px]">
          <h1 className="text-[28px] font-semibold mb-2 text-white">
            Sign in to Coinbase
          </h1>
          <p className="text-[15px] text-gray-400 mb-8 leading-relaxed">
            Access your account to trade crypto, manage your portfolio, and
            more.
          </p>

          {/* Email Field */}
          <div className="mb-4">
            <label
              htmlFor="signin-email"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Email
            </label>
            <input
              id="signin-email"
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-[15px]"
            />
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label
              htmlFor="signin-password"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Password
            </label>
            <input
              id="signin-password"
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors text-[15px]"
            />
          </div>

          {/* Continue Button (non-functional placeholder) */}
          <button
            id="signin-continue-btn"
            className="w-full py-3.5 bg-[#1a3a5c] hover:bg-[#1f4570] text-white font-semibold rounded-full transition-colors text-[15px] cursor-pointer mb-6"
          >
            Continue
          </button>

          {/* Sign up link */}
          <p className="text-center text-sm text-gray-400">
            New to Coinbase?{" "}
            <Link
              to="/signup"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
