import React from "react";
import { useNavigate } from "react-router-dom";

const UserDropdown = () => {
  const navigate = useNavigate();

  return (
    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-md border border-gray-200">
      <ul>
        <li
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          onClick={() => navigate("/profile")}
        >
          My Profile
        </li>
        <li
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          onClick={() => navigate("/my-trips")}
        >
          My Trips
        </li>
        <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
        <li className="px-4 py-2 hover:bg-red-100 cursor-pointer text-red-500">
          Logout
        </li>
      </ul>
    </div>
  );
};

export default UserDropdown;
