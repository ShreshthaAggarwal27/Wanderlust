import React from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Edit, Trash, BarChart, Map, Calendar } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-16 w-64 h-screen bg-gray-900 text-white flex flex-col py-6 px-4">
      <Link to="/dashboard"><h2 className="text-2xl font-bold mb-6 text-center">Dashboard</h2></Link>
      
      <nav className="space-y-4">
        <Link to="/create-trip" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <PlusCircle size={20} /> Create Trip
        </Link>
        <Link to="/update-trip" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <Edit size={20} /> Update Trip
        </Link>
        <Link to="/delete-trip" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <Trash size={20} /> Delete Trip
        </Link>
        <Link to="/analytics" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <BarChart size={20} /> Analytics
        </Link>
        <Link to="/my-trips" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <Map size={20} /> My Trips
        </Link>
        <Link to="/travel-plans" className="flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg">
          <Calendar size={20} /> Travel Plans
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
