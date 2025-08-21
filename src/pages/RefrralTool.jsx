import React, { useState } from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";

function ReferralTool() {
  const [showDetails, setShowDetails] = useState(false);
  const [productName, setProductName] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Product data
  const products = {
    "Amrutam Nari Sondarya Malt": {
      image: image4,
      link: "https://www.amrutam.global//nari-sondarya-malt/",
      coupon: "AMU738278",
    },
    "Amrutam Chyawanprash": {
      image: image5,
      link: "https://www.amrutam.global//chyawanprash/",
      coupon: "AMU123456",
    },
    "Amrutam Brain Malt": {
      image: image6,
      link: "https://www.amrutam.global//brain-malt/",
      coupon: "AMU987654",
    },
  };

  const handleGet = () => {
    if (products[productName]) {
      setShowDetails(true);
    } else {
      alert("Please enter or select a valid product!");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied: " + text);
  };

  return (
    <div className="w-full p-6">
      {/* Product Selection */}
      <div className="w-[95%] bg-white border-gray-200 rounded-lg p-6 m-9 shadow">
        <h1 className="text-black text-2xl m-4">Product Link / Coupon</h1>
        <div className="flex items-center relative m-3 w-[50%]">
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder=" "
            className="peer w-full h-[45px] rounded-2xl border-2 px-4 pr-10 pt-2  border-gray-300  text-black focus:outline-none"
          />
          <label
            htmlFor="productName"
            className="absolute left-4 top-2 text-gray-400 transition-all duration-200 
                     peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
                     peer-focus:-top-2 peer-focus:text-sm peer-focus:text-gray-600 bg-white px-1"
          >
            Enter the name of product
          </label>
          <IoIosArrowDropdown
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl cursor-pointer"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />

          {/* Dropdown List */}
          {dropdownOpen && (
            <ul className="absolute top-[48px] left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10">
              {Object.keys(products).map((product) => (
                <li
                  key={product}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setProductName(product);
                    setDropdownOpen(false);
                  }}
                >
                  {product}
                </li>
              ))}
            </ul>
          )}
        </div>
        <h1 className="text-gray-400 px-1 py-1 mx-2">
          Enter or select the name of product you want to refer to your patient
        </h1>
        <div className="flex justify-end">
          <button
            onClick={handleGet}
            className="bg-green-700 w-[15%] rounded-lg h-[35px] text-white cursor-pointer"
          >
            Get
          </button>
        </div>
      </div>

      {/* Product Details */}
      {showDetails && products[productName] && (
        <div className="w-[95%] bg-white border-gray-200 rounded-lg p-6 m-9 shadow">
          <div className="flex gap-6">
            <img
              src={products[productName].image}
              alt="Product"
              className="w-40 h-40 rounded-lg object-cover"
            />
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={products[productName].link}
                  readOnly
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2"
                />
                <button
                  onClick={() => copyToClipboard(products[productName].link)}
                  className="bg-green-700 px-4 py-2 rounded-lg text-white"
                >
                  Copy
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={products[productName].coupon}
                  readOnly
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-2"
                />
                <button
                  onClick={() => copyToClipboard(products[productName].coupon)}
                  className="bg-green-700 px-4 py-2 rounded-lg text-white"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="p-4 bg-gray-100 rounded-lg text-center">

              <h2 className="text-xl font-bold">255</h2>
              <p className="text-gray-500">Total Referral</p>
            </div>
            <div className="p-4 bg-gray-100 rounded-lg text-center">
              <h2 className="text-xl font-bold">55</h2>
              <p className="text-gray-500">Total Orders</p>
            </div>
            <div className="p-4 bg-gray-100 rounded-lg text-center">
              <h2 className="text-xl font-bold">5,540</h2>
              <p className="text-gray-500">Total Revenue</p>
            </div>
            <div className="p-4 bg-gray-100 rounded-lg text-center">
              <h2 className="text-xl font-bold">5</h2>
              <p className="text-gray-500">Total Link/Coupon</p>
            </div>
          </div>
        </div>
      )}

      {/* Cart Discount */}
      <div className="w-[95%] bg-white border-gray-200 rounded-lg p-6 m-9 shadow">
        <h1 className="text-black text-2xl mb-4">Cart Discount</h1>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value="DRLIAM2374"
            readOnly
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2"
          />
          <button
            onClick={() => copyToClipboard("DRLIAM2374")}
            className="bg-green-700 px-4 py-2 rounded-lg text-white"
          >
            Copy
          </button>
        </div>
        <h1 className="text-gray-400 px-1 py-2">
          Note: Share this Link/Coupon with your patient. For every purchase someone makes
          using your Link/Coupon. You get credit.
        </h1>
      </div>
    </div>
  );
}

export default ReferralTool;
