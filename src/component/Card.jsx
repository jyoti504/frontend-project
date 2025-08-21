 import React from "react";

const Card = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
};

export default Card;
