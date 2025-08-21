import React from 'react'
import { RxDropdownMenu } from "react-icons/rx";
import { FaSearch } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { IoIosNotifications } from "react-icons/io";
import { CiSettings } from "react-icons/ci";
import image from '../assets/doctor.jpg';

function Nav() {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow-md " >

      {/* Left Side */}
      <div className="flex items-center gap-4 ">
        <span className="text-2xl font-bold text-blue-600">AMRTUM</span>
        <RxDropdownMenu className="text-xl cursor-pointer" />

        <div className="flex items-center border rounded-lg px-3 py-1 bg-gray-100">
          <FaSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search here..."
            className="bg-transparent outline-none text-sm"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        <FaMessage className="text-xl cursor-pointer text-gray-700" />
        <IoIosNotifications className="text-2xl cursor-pointer text-gray-700" />

        {/* Doctor Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-semibold">Dr. Liam Michael</p>
            <h1 className="text-sm text-gray-500">Doctor</h1>
          </div>
          <img
            src={image}
            alt="doctor"
            className="w-10 h-10 rounded-full border object-cover"
          />
        </div>
        <CiSettings className="text-2xl cursor-pointer text-gray-700" />
      </div>
    </div>
  );
}

export default Nav;
