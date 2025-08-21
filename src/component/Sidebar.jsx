import React, { useState } from "react";
import { RxDashboard } from "react-icons/rx";
import { FaUserMd, FaWallet } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { MdEventAvailable, MdPeople } from "react-icons/md";
import { Link } from "react-router-dom";
import { IoIosArrowDropdown, IoIosArrowDropup } from "react-icons/io";

const Sidebar = () => {
 
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const links = [
    { name: "Dashboard", path: "/", icon: <RxDashboard /> },
    { name: "Patients", path: "/patients", icon: <MdPeople /> },
    { name: "Doctor Schedule", path: "/doctor-schedule", icon: <MdEventAvailable /> },
    { name: "Appointments", path: "/appointments", icon: <MdEventAvailable /> },
    { name: "Chat", path: "/chat", icon: <BsChatDots /> },
    { name: "Consultation", path: "/consultation", icon: <FaUserMd /> },

   
    {
      name: "Wallet",
      icon: <FaWallet />,
      hasDropdown: true,
      subLinks: [
        { name: "Dashboard", path: "/" },  // 👈 here Dashboard is inside Wallet
        { name: "Transactions", path: "/wallet/transactions" },
      ],
    },

   
    {
      name: "Affiliate",
      icon: <FaWallet />,
      hasDropdown: true,
      subLinks: [
        { name: "Dashboard", path: "/" },  
         {name:'Refrral Tool',path:'/refrralTool'},
        { name: "Earning History", path: "/earningHistory" },
        
      ],
    },
  ];

  return (
    <div className="h-screen w-64 bg-white text-black p-4 flex flex-col mt-16">
      <h1 className="text-2xl font-bold mb-6">Main</h1>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.name}>
            {/* 🔹 Normal link OR dropdown */}
            {!link.hasDropdown ? (
              <Link
                to={link.path}
                className="flex items-center gap-2 hover:bg-amber-500 p-2 rounded-lg"
              >
                {link.icon} {link.name}
              </Link>
            ) : (
              <div>
                {/* Dropdown button */}
                <button
                  onClick={() => toggleDropdown(link.name)}
                  className="flex items-center justify-between w-full hover:bg-amber-500 p-2 rounded-lg"
                >
                  <span className="flex items-center gap-2">
                    {link.icon} {link.name}
                  </span>
                  {openDropdown === link.name ? (
                    <IoIosArrowDropup className="text-gray-600" />
                  ) : (
                    <IoIosArrowDropdown className="text-gray-600" />
                  )}
                </button>

                {/* Submenu */}
                {openDropdown === link.name && (
                  <ul className="ml-8 mt-2 space-y-2">
                    {link.subLinks.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          to={sub.path}
                          className="block p-2 text-sm hover:bg-gray-200 rounded"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

