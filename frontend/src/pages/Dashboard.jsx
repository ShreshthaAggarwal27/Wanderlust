import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import useTripStore from "../store/tripStore";
import { format } from "date-fns";

const recommendations = [
  { id: 1, name: "Bali, Indonesia", image: "/assets/images/bali.jpg" },
  { id: 2, name: "Paris, France", image: "/assets/images/paris.jpg" },
  { id: 3, name: "Santorini, Greece", image: "/assets/images/santorini.jpg" },
];

const Dashboard = () => {
  const [date, setDate] = useState(new Date());
  const { user } = useAuthStore();
  const { trips, fetchTrips } = useTripStore();
  const nameParts = user?.name?.trim().split(" ") || [];
  const firstName = nameParts[0] || ""; // First name

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  const prepareExpenseData = (trips) => {
    if (!trips || trips.length === 0) return [];

    const expenseMap = {};

    trips.forEach((tripState) => {
      if (tripState?.map?.route && Array.isArray(tripState.map.route)) {
        tripState.map.route.forEach((location) => {
          if (location?.expenses && Array.isArray(location.expenses)) {
            location.expenses.forEach((expense) => {
              if (expenseMap[expense.expenseType]) {
                expenseMap[expense.expenseType] += expense.amount;
              } else {
                expenseMap[expense.expenseType] = expense.amount;
              }
            });
          }
        });
      }
    });

    return Object.keys(expenseMap).map((expenseType) => ({
      name: expenseType,
      value: expenseMap[expenseType],
    }));
  };

  const expenseData = prepareExpenseData(trips);
  const filteredExpenseData = expenseData.filter(
    (entry) => entry.value > 0 && entry.name !== undefined
  );

  const totalExpenses = expenseData.reduce((total, expense) => {
    const value = Number(expense.value) || 0; // Ensure value is a valid number
    return total + value;
  }, 0);

  const upcomingTrips = trips?.filter((trip) => new Date(trip.startDate) > new Date());
  const pastTrips = trips?.filter((trip) => new Date(trip.startDate) <= new Date());

  // Budget Comparison Function
  const getBudgetComparisonData = (trips) => {
    if (!trips || trips.length === 0) return [];

    return trips.map((trip) => {
      const actual = trip.map?.route?.reduce((total, location) => {
        return total + (location.expenses?.reduce((sum, expense) => sum + expense.amount, 0) || 0)
      }, 0);

      return {
        name: trip.title,
        budget: trip.budget || 0, // Fallback to 0 if budget is undefined
        actual: actual || 0, // Fallback to 0 if actual is undefined
      };
    });
  };

  const budgetComparisonData = getBudgetComparisonData(trips);

  return (
    <div className="h-screen flex bg-gray-100">
      <Navbar username={firstName} />
      <Sidebar />

      {/* Main Content Area */}
      <main className="ml-64 p-8 w-full mt-16">
        <h1 className="text-3xl font-bold mb-6">Welcome Back, {firstName}!</h1>

        {/* Top Section: Key Metrics */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Total Trips */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Total Trips</h2>
            <p className="text-2xl font-bold text-blue-500">{trips.length}</p>
          </div>

          {/* Total Expenses */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Total Expenses</h2>
            <p className="text-2xl font-bold text-green-500">₹{totalExpenses}</p>
          </div>

          {/* Upcoming Trips */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-3">Upcoming Trips</h2>
            <p className="text-2xl font-bold text-purple-500">{upcomingTrips.length}</p>
          </div>
        </div>

        {/* Middle Section: Analytics */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Expense Breakdown (Pie Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Expense Breakdown</h2>
            {expenseData.length > 0 ? (
              <PieChart width={500} height={300}>
                <Pie
                  data={filteredExpenseData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(2)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF", "#FF1919"][index % 6]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            ) : (
              <p className="text-gray-500">No expenses yet.</p>
            )}
          </div>

          {/* Budget Comparison (Bar Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Budget vs. Actual Spending</h2>
            {budgetComparisonData.length > 0 ? (
              <BarChart width={500} height={300} data={budgetComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="budget" fill="#8884d8" />
                <Bar dataKey="actual" fill="#82ca9d" />
              </BarChart>
            ) : (
              <p className="text-gray-500">No budget data available.</p>
            )}
          </div>
        </div>

        {/* Bottom Section: Trips and Recommendations */}
        <div className="grid grid-cols-2 gap-6">
          {/* Upcoming Trips */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Upcoming Trips</h2>
            {upcomingTrips.length > 0 ? (
              <ul className="list-disc list-inside">
                {upcomingTrips.map((trip) => (
                  <li key={trip._id} className="text-lg text-gray-500">
                    {trip.title} ({format(new Date(trip.startDate), "MMMM yyyy")})
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">No upcoming trips</p>
            )}
          </div>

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