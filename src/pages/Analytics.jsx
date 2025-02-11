import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const dummyTrips = [
  { id: 1, name: "Paris Adventure", destination: "Paris", budget: 3000, expenses: { food: 500, travel: 700, lodging: 1000, transport: 500 } },
  { id: 2, name: "Beach Getaway", destination: "Maldives", budget: 5000, expenses: { food: 1000, travel: 1200, lodging: 2000, transport: 800 } },
];

const Analytics = () => {
  const [trips, setTrips] = useState(dummyTrips);
  const [selectedTripId, setSelectedTripId] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTrip, setNewTrip] = useState({ name: "", destination: "", budget: "", expenses: { food: 0, travel: 0, lodging: 0, transport: 0 } });

  // Handle trip selection
  const handleTripSelection = (event) => {
    setSelectedTripId(event.target.value);
  };

  // Handle form input
  const handleInputChange = (event, category) => {
    if (category) {
      setNewTrip({ ...newTrip, expenses: { ...newTrip.expenses, [category]: Number(event.target.value) } });
    } else {
      setNewTrip({ ...newTrip, [event.target.name]: event.target.value });
    }
  };

  // Add new trip analytics
  const handleAddTripAnalytics = () => {
    if (!newTrip.name || !newTrip.destination || !newTrip.budget) {
      alert("Please fill out all details.");
      return;
    }

    const newId = trips.length + 1;
    setTrips([...trips, { id: newId, ...newTrip }]);
    setShowAddForm(false);
    setNewTrip({ name: "", destination: "", budget: "", expenses: { food: 0, travel: 0, lodging: 0, transport: 0 } });
    alert("Trip analytics added successfully!");
  };

  // Get selected trip analytics data
  const selectedTrip = trips.find((trip) => trip.id === parseInt(selectedTripId));

  // Calculate total expenses
  const totalExpenses = selectedTrip
    ? Object.values(selectedTrip.expenses).reduce((sum, expense) => sum + expense, 0)
    : 0;

  // Data for pie chart
  const expenseData = selectedTrip
    ? Object.entries(selectedTrip.expenses).map(([key, value]) => ({ name: key, value }))
    : [];

  // Colors for pie chart
  const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"];

  return (
    <div className="max-w-xl mx-auto bg-white p-6 shadow-md rounded-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Trip Analytics</h2>

      {/* Trip Selection */}
      <label className="block font-semibold mb-2">Select a Trip to View Analytics:</label>
      <select className="w-full p-2 border rounded-md mb-4" onChange={handleTripSelection} value={selectedTripId}>
        <option value="">-- Choose a Trip --</option>
        {trips.map((trip) => (
          <option key={trip.id} value={trip.id}>
            {trip.name} - {trip.destination}
          </option>
        ))}
      </select>

      {/* Display Analytics */}
      {selectedTrip && (
        <div className="p-4 border rounded-md bg-gray-100">
          <h3 className="text-lg font-semibold">{selectedTrip.name} - {selectedTrip.destination}</h3>
          <p><strong>Budget:</strong> ${selectedTrip.budget}</p>
          <p><strong>Total Expenses:</strong> ${totalExpenses}</p>

          {totalExpenses > selectedTrip.budget && (
            <p className="text-red-600 font-bold">Warning: You have exceeded the budget!</p>
          )}

          {/* Pie Chart for Expense Breakdown */}
          <div className="flex justify-center mt-4">
            <PieChart width={250} height={250}>
              <Pie data={expenseData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
        </div>
      )}

      {/* Add New Trip Analytics Button */}
      <button onClick={() => setShowAddForm(true)} className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md">
        Add Analytics for New Trip
      </button>

      {/* Add New Trip Analytics Form */}
      {showAddForm && (
        <div className="mt-6 p-4 border rounded-md bg-gray-100">
          <h3 className="text-lg font-semibold mb-2">Add New Trip Analytics</h3>

          <label className="block mb-2 font-semibold">Trip Name:</label>
          <input type="text" name="name" value={newTrip.name} onChange={handleInputChange} className="w-full p-2 border rounded-md mb-2" />

          <label className="block mb-2 font-semibold">Destination:</label>
          <input type="text" name="destination" value={newTrip.destination} onChange={handleInputChange} className="w-full p-2 border rounded-md mb-2" />

          <label className="block mb-2 font-semibold">Total Budget ($):</label>
          <input type="number" name="budget" value={newTrip.budget} onChange={handleInputChange} className="w-full p-2 border rounded-md mb-2" />

          <h4 className="text-md font-bold mt-4">Expenses Breakdown:</h4>
          {["food", "travel", "lodging", "transport"].map((category) => (
            <div key={category} className="mb-2">
              <label className="block font-semibold">{category.charAt(0).toUpperCase() + category.slice(1)} ($):</label>
              <input type="number" value={newTrip.expenses[category]} onChange={(e) => handleInputChange(e, category)} className="w-full p-2 border rounded-md" />
            </div>
          ))}

          <button onClick={handleAddTripAnalytics} className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white py-2 rounded-md">
            Save Analytics
          </button>

          <button onClick={() => setShowAddForm(false)} className="w-full mt-2 bg-gray-300 text-black py-2 rounded-md">
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default Analytics;
