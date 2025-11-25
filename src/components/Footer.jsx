// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* ЛОГО + КОНТАКТЫ */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src="/src/assets/Logo.png" alt="" className="w-10 h-10" />
              <span className="text-2xl font-bold text-gray-900">SkillBridge</span>
            </div>

            <div className="space-y-4 text-gray-600">
              <div className="flex items-center gap-3">
                <img src="/src/assets/email.png" alt="" className="w-5 h-5" />
                <span>hello@skillbridge.com</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/src/assets/phone.png" alt="" className="w-5 h-5" />
                <span>+91 91813 23 2309</span>
              </div>
              <div className="flex items-center gap-3">
                <img src="/src/assets/adress.png" alt="" className="w-5 h-5" />
                <span>Somewhere in the World</span>
              </div>
            </div>
          </div>

          {/* HOME */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">Home</h3>
            <ul className="space-y-3 text-gray-600">
              <li>Benefits</li>
              <li>Our Courses</li>
              <li>Our Testimonials</li>
              <li>Our FAQ</li>
            </ul>
          </div>

          {/* ABOUT US */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">About Us</h3>
            <ul className="space-y-3 text-gray-600">
              <li>Company</li>
              <li>Achievements</li>
              <li>Our Goals</li>
            </ul>
          </div>

          {/* SOCIAL PROFILES */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">Social Profiles</h3>
            <div className="flex gap-4">
              <img src="/src/assets/Icon (1).png" alt="" className="w-10 h-10" />
              <img src="/src/assets/Icon (2).png" alt="" className="w-10 h-10" />
              <img src="/src/assets/Icon (3).png" alt="" className="w-10 h-10" />
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200 mt-10 pt-8 text-center text-gray-500 text-sm">
          © 2023 SkillBridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;