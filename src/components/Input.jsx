// src/components/Input.jsx
import React from 'react';

const Input = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ЛЕВАЯ ЧАСТЬ — ФОРМА */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 lg:p-14">
            <form className="space-y-8">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-700 font-medium mb-3 text-lg">First Name</p>
                  <input type="text" placeholder="Enter First Name" className="w-full px-6 py-5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-400" />
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-3 text-lg">Last Name</p>
                  <input type="text" placeholder="Enter Last Name" className="w-full px-6 py-5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-400" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-700 font-medium mb-3 text-lg">Email</p>
                  <input type="email" placeholder="Enter your Email" className="w-full px-6 py-5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-400" />
                </div>
                <div>
                  <p className="text-gray-700 font-medium mb-3 text-lg">Phone</p>
                  <input type="tel" placeholder="Enter Phone Number" className="w-full px-6 py-5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-400" />
                </div>
              </div>

              <div>
                <p className="text-gray-700 font-medium mb-3 text-lg">Subject</p>
                <input type="text" placeholder="Enter your Subject" className="w-full px-6 py-5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder-gray-400" />
              </div>

              <div className="text-center pt-8">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-16 py-5 rounded-2xl transition shadow-xl text-lg">
                  Send Your Message
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10 lg:p-14 flex flex-col justify-between">
            <div className="space-y-16">

              <div className="text-center">
                <div className=" w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center">
                  <img src="/src/assets/email.png" alt="" />
                </div>
                <p className="text-gray-600 text-[18px]">Email</p>
                <p className="text-gray-900 font-semibold text-[18px] mt-1">support@skillbridge.com</p>
              </div>

              <div className="text-center">
                <div className=" w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center">
                  <img src="/src/assets/phone.png" alt="" />
                </div>
                <p className="text-gray-600 text-[18px]">Phone</p>
                <p className="text-gray-900 font-semibold text-[18px] mt-1">+91 00000 00000</p>
              </div>

              <div className="text-center">
                <div className="w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center">
                  <img src="/src/assets/adress.png" alt="" />
                </div>
                <p className="text-gray-600 text-[18px]">Address</p>
                <p className="text-gray-900 font-semibold text-[18px] mt-1">Some Where In the World</p>
              </div>

            </div>

            <div className="mt-auto text-center">
              <div className="flex justify-center gap-6 mb-4">
                <img src="/src/assets/Icon (1).png" alt="" />
                <img src="/src/assets/Icon (2).png" alt="" />
                <img src="/src/assets/Icon (3).png" alt="" />
              </div>
              <p className="text-gray-600 text-[18px]">Social Profiles</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Input;