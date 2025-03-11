import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import useTripStore from "../store/tripStore";
import ExpensePieChart from "../components/ExpensePieChart";

const Analytics = () => {
  const { trips, isLoading, error, fetchTrips } = useTripStore();
  const [selectedTripId, setSelectedTripId] = useState("");
  const [tripData, setTripData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleTripSelection = (event) => {
    const tripId = event.target.value;
    setSelectedTripId(tripId);
    const trip = trips.find((t) => t._id === tripId);
    setTripData(trip);
  };

  const prepareExpenseData = (tripData) => {
    if (!tripData?.map?.route) return [];

    // Aggregate expenses by expenseType
    const expenseMap = {};

    tripData.map.route.forEach((location) => {
      if (location.expenses && location.expenses.length > 0) {
        location.expenses.forEach((expense) => {
          if (expense.expenseType && !isNaN(expense.amount)) {
            if (expenseMap[expense.expenseType]) {
              expenseMap[expense.expenseType] += Number(expense.amount);
            } else {
              expenseMap[expense.expenseType] = Number(expense.amount);
            }
          }
        });
      }
    });

    // Convert the map to an array of objects for Recharts
    return Object.keys(expenseMap).map((expenseType) => ({
      name: expenseType,
      value: expenseMap[expenseType],
    }));
  };

  const expenseData = prepareExpenseData(tripData);
  const totalExpenses = expenseData.reduce((total, expense) => total + expense.value, 0);

  // Debug logs
  console.log("Selected Trip Data:", tripData);
  console.log("Expense Data:", expenseData);
  console.log("Total Expenses:", totalExpenses);
  console.log("Budget:", tripData?.budget);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div>
      <Navbar />
      <Sidebar />
      <div className="ml-140 mt-25 max-w-xl mx-auto bg-white p-6 shadow-md rounded-md">
        <h2 className="text-2xl font-bold mb-4">Trip Analytics</h2>

        <label className="block font-semibold mb-2">Select a Trip:</label>
        <select
          className="w-full p-2 border rounded-md mb-4"
          onChange={handleTripSelection}
          value={selectedTripId}
        >
          <option value="">-- Choose a Trip --</option>
          {trips.map((trip) => (
            <option key={trip._id} value={trip._id}>
              {trip.title} - {trip.destination}
            </option>
          ))}
        </select>

        {tripData && (
          <>
            {expenseData.length > 0 ? ( // Check if there are expenses
              <>
                <p className="text-md mt-4">Total Expenses: ₹{Number(totalExpenses)}</p>
                <p className="text-md mt-4">
                  Budget Amount Left: ₹
                  {!isNaN(tripData.budget) && !isNaN(totalExpenses)
                    ? Number(tripData.budget - totalExpenses)
                    : "N/A"}
                </p>
                <ExpensePieChart expenseData={expenseData} />
              </>
            ) : (
              <p className="text-gray-500">No expenses yet.</p> // Show message if no expenses
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Analytics;