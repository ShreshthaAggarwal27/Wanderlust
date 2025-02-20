import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import useTripStore from "../store/tripStore";
import { format } from "date-fns";

const expenseData = [
  { name: "Flights", value: 20000, color: "#FF6B6B" },
  { name: "Hotels", value: 15000, color: "#6B6BFF" },
  { name: "Food", value: 10000, color: "#6BFF6B" },
  { name: "Activities", value: 5000, color: "#FFFF6B" },
];

const recommendations = [
  { id: 1, name: "Bali, Indonesia", image: "/assets/images/bali.jpg" },
  { id: 2, name: "Paris, France", image: "/assets/images/paris.jpg" },
  { id: 3, name: "Santorini, Greece", image: "/assets/images/santorini.jpg" },
];

const Dashboard = () => {
  const [date, setDate] = useState(new Date());
  const { user } = useAuthStore();
  const { trips, fetchTrips } = useTripStore();

   useEffect(() => {
      fetchTrips();
    }, [fetchTrips]);

  return (
    <div className="h-screen flex bg-gray-100">
      <Navbar username={user.name} />
      <Sidebar />

      {/* Main Content Area */}
      <main className="ml-64 p-8 w-full mt-16">
        <h1 className="text-3xl font-bold mb-6">Welcome Back!</h1>

        <div className="grid grid-cols-3 gap-6">
          {/* Trip Overview Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Total Trips</h2>
            <p className="text-2xl font-bold text-blue-500">{trips.length}</p>
          </div>

          {/* Expense Overview Card */}
          <motion.div
            className="bg-white p-6 rounded-lg shadow-md flex justify-center items-center"
            whileHover={{ scale: 1.05 }}
          >
            <PieChart width={200} height={200}>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </motion.div>

          {/* Travel Plans */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Upcoming Trips</h2>

            {trips?.filter((trip) => new Date(trip.startDate) > new Date()).length > 0 ? (
              <ul className="list-disc list-inside">
                {trips
                  ?.filter((trip) => new Date(trip.startDate) > new Date()) // Only future trips
                  .map((trip) => (
                    <li key={trip._id} className="text-lg text-gray-500">
                      {trip.title} ({format(new Date(trip.startDate), "MMMM yyyy")})
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="text-gray-400">No upcoming trips</p>
            )}
          </div>

        </div>

        {/* Lower Section */}
        <div className="grid grid-cols-2 gap-6 mt-8">
          {/* Travel Recommendations */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Travel Recommendations</h2>
            <div className="grid grid-cols-3 gap-4">
              {recommendations.map((place) => (
                <motion.div
                  key={place.id}
                  className="rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                >
                  <img src={place.image} alt={place.name} className="w-full h-24 object-cover" />
                  <p className="text-center font-semibold p-2">{place.name}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Calendar</h2>
            <Calendar
              onChange={setDate}
              value={date}
              className="rounded-lg shadow-md"
            />
          </div>
        </div>

        {/* Journaling Section */}
        <motion.div
          className="mt-8 bg-white p-6 rounded-lg shadow-md"
          whileHover={{ scale: 1.02 }}
        >
          <h2 className="text-xl font-semibold mb-3">Your Travel Journal</h2>
          <textarea
            className="w-full h-40 p-3 border rounded-lg"
            placeholder="Write about your adventures..."
          />
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
