import React from "react";
import { Link, useLocation } from "react-router-dom";
import { RiArrowRightSLine } from "react-icons/ri";
export const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <div className="bg-white px-6 py-2 shadow-sm ml-69 mt-2 rounded-lg w-[1000px]">
      <nav className="text-sm text-gray-600">
        <ol className="flex gap-2 flex-wrap ">
          <li>
            <Link to="/" className="text-black-600 hover:underline ">
              Affiliate
            </Link>
          </li>
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            return (
              <li key={to} className="flex gap-2 ">
                <RiArrowRightSLine className="m-1" />
                <Link to={to} className="capitalize hover:underline">
                  {value}
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};
export default Breadcrumb