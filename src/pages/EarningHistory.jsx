 


import React from "react";
import image4 from "../assets/image4.jpg";
import image5 from "../assets/image5.jpg";
import image6 from "../assets/image6.jpg";
 
import { FaSearch } from "react-icons/fa";
import { TfiReload } from "react-icons/tfi";
import { RiArrowUpDownFill } from "react-icons/ri";
import { TbCone2 } from "react-icons/tb";

const EarningHistory = () => {
  return (
    <div className="p-6">
      <div className="mt-6 bg-white shadow-md rounded-2xl p-4">
      
        <div className="flex flex-wrap items-center mb-4">
          <h1 className="text-lg font-semibold mr-9">Earning History</h1>
          <div className="flex items-center border rounded-lg px-3 py-1 relative bg-gray-100">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm"
              style={{ borderRadius: 'none' }} />
          </div>
          <TfiReload className="m-5 bg-gray-100 rounded-lg w-7 h-6" />
          <div className="flex flex-wrap justifiy-between justify-center absolute right-0 m-20 ">
            <RiArrowUpDownFill className="m-8 bg-gray-100 rounded-lg w-7 h-6" />
            <TbCone2 className="m-8 bg-gray-100 rounded-lg w-7 h-6" />
          </div>
        </div>

        {/* Table */}
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">S.No</th>
              <th className="p-2">Product Name</th>
              <th className="p-2">Date</th>
              <th className="p-2">Time</th>
              <th className="p-2">Coupon Link</th>
              <th className="p-2">Commission</th>
              <th className="p-2">Earning</th>
              <th className="p-2">status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="text-center border-t">
              <td className="p-2">
                <input type="checkbox" className="mr-2" />1</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image4} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Amrutam Nari sondary Mait
              </td>
              <td className="p-2">18 Oct 2021</td>
              <td className="p-2">04:10pm</td>
              <td className="p-2">AMU2344</td>
              <td className="p-2">15%</td>
              <td className="p-2">INR 120</td>
              <td className="p-2 text-green-400">Paid</td>

            </tr>
            <tr className="text-center border-t">
              <td className="p-2">  <input type="checkbox" className="mr-2" />2</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image5} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Amrutam Nari sondary Mait
              </td>
              <td className="p-2">19 Oct 2021</td>
              <td className="p-2">04:10pm</td>
              <td className="p-2">AMU2344</td>
              <td className="p-2">15%</td>
              <td className="p-2">INR 112</td>
              <td className="p-2 text-green-400">Paid</td>

            </tr>
            <tr className="text-center border-t">
              <td className="p-2">  <input type="checkbox" className="mr-2" />2</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image6} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Amrutam Nari sondary Mait
              </td>
              <td className="p-2">19 Oct 2021</td>
              <td className="p-2">06:10pm</td>
              <td className="p-2">AMU2344</td>
              <td className="p-2">20%</td>
              <td className="p-2">INR 82</td>
              <td className="p-2 text-red-400">Pending</td>

            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default EarningHistory;