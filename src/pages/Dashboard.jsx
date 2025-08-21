import React from "react";
import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import Card from "../component/Card";
import { FaSearch } from "react-icons/fa";
import { TfiReload } from "react-icons/tfi";
import { RiArrowUpDownFill } from "react-icons/ri";
import { TbCone2 } from "react-icons/tb";

const Dashboard = () => {
  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Coupon Clicks" value="255" />
        <Card title="Total Orders" value="55" />
        <Card title="Total Revenue" value="₹5540" />
        <Card title="Total Link/Coupon" value="5" />
      </div>
      {/* Table Section */}
      <div className="mt-6 bg-white shadow-md rounded-2xl p-4">
        {/* Title + Search Input */}
        <div className="flex flex-wrap items-center mb-4">
          <h1 className="text-lg font-semibold mr-9">Referral Overview</h1>
          <div className="flex items-center border rounded-lg px-3 py-1 relative">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm "
            />
          </div>
          <TfiReload className="m-5" />
          <div className="flex flex-wrap justifiy-between justify-center absolute right-0 m-20">
            <RiArrowUpDownFill className="m-8" />
            <TbCone2 className="m-8"/>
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
              <th className="p-2">Coupen Link</th>
              <th className="p-2">Commission</th>
              <th className="p-2">Clicks</th>
              <th className="p-2">Orders</th>
              <th className="p-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr className="text-center border-t">
              <td className="p-2">
                <input type="checkbox" className="mr-2" />1</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image1} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Andres Lolema
              </td>
              <td className="p-2">18 Oct 2021</td>
              <td className="p-2">04:10pm</td>
               <td className="p-2">AMU2344</td>
              <td className="p-2">15%</td>
              <td className="p-2">4</td>
              <td className="p-2">2</td>
              <td className="p-2">₹545</td>
            </tr>
            <tr className="text-center border-t">
              <td className="p-2">  <input type="checkbox" className="mr-2" />2</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image2} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Smith Bruklin
              </td>
              <td className="p-2">19 Oct 2021</td>
              <td className="p-2">04:10pm</td>
               <td className="p-2">AMU2344</td>
                 <td className="p-2">15%</td>
              <td className="p-2">5</td>
              <td className="p-2">2</td>
              <td className="p-2">₹600</td>
            </tr>
                <tr className="text-center border-t">
              <td className="p-2">  <input type="checkbox" className="mr-2" />2</td>
              <td className="p-2 flex items-center gap-2 justify-center">
                <img src={image3} alt="" className="w-[25px] h-[25px] rounded-lg" />
                Willian stephin
              </td>
              <td className="p-2">19 Oct 2021</td>
              <td className="p-2">06:10pm</td>
               <td className="p-2">AMU2344</td>
                 <td className="p-2">15%</td>
              <td className="p-2">5</td>
              <td className="p-2">2</td>
              <td className="p-2">₹600</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Dashboard;