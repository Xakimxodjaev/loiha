import React from "react";

const Header = () => {
  const handleSignup = () => console.log("Sign Up clicked");
  const handleLogin = () => console.log("Login clicked");

  return (
    <header className="w-full">
      <div className="w-full bg-[#FF9500] text-white text-sm py-2 text-center flex items-center justify-center gap-2">
        <span>Free Courses 🌟 Sale Ends Soon, Get It Now</span>
        <span className="text-lg">→</span>
      </div>

      <nav className="w-full flex items-center justify-between py-4 px-6 bg-white shadow">
        <div className="flex items-center gap-6">
          <div className="p-2 rounded-md flex items-center">
            <img src="/src/assets/Logo.png" alt="logo" className="w-6 h-6" />
          </div>

          <ul className="flex items-center gap-6 text-sm text-gray-700 ml-4">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">Courses</li>
            <li className="cursor-pointer">About Us</li>
            <li className="cursor-pointer">Pricing</li>
            <li className="cursor-pointer">Contact</li>
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSignup}
            className="text-gray-700 text-sm active:scale-95 transition"
          >
            Sign Up
          </button>

          <button
            onClick={handleLogin}
            className="bg-[#FF9500] text-white px-4 py-2 rounded-md text-sm active:scale-95 transition"
          >
            Login
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
