import "leaflet-routing-machine";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/assets/css/leaflet.css";

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents, Polyline } from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ExpensePieChart from "../components/ExpensePieChart";
import useTripStore from "../store/tripStore";

import { ToastContainer, toast } from "react-toastify";
import L from "leaflet";

const TripDetails = () => {
  const { trip, getTripById, isLoading, error, addLocationToTrip } = useTripStore();
  const { id } = useParams();
  const [tripState, setTripState] = useState(null);
  const [markerPosition, setMarkerPosition] = useState(null);
  const [visibleInput, setVisibleInput] = useState(""); 
  const [address, setAddress] = useState(""); 
  const [notes, setNotes] = useState("");
  const [amount, setAmount] = useState("");
  const [expenseType, setExpenseType] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    if (id) {
      console.log("Fetching trip details for ID:", id);
      getTripById(id);
    }
  }, [id, getTripById]);

  useEffect(() => {
    setTripState(trip); 
  }, [trip]);

  console.log("Rendering trip:", tripState);

  const getAddress = async (lat, lng) => {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch address");
      const data = await response.json();
      return data.display_name || "Unknown location";
    } catch (error) {
      console.error("Error fetching address:", error);
      toast.error("Failed to fetch address. Try again.");
      return "Unknown location";
    }
  };

  const handleAddExpense = () => {
    if (!amount || !expenseType) {
      toast.error("Please enter amount and expense type");
      return;
    }

    const newExpense = {
      amount: Number(amount),
      expenseType,
    };

    setExpenses([...expenses, newExpense]);
    setAmount("");
    setExpenseType("");
  };

  const handleSaveDetails = async () => {
    if (!markerPosition) return;

    const newLocation = {
      lat: markerPosition[0],
      lng: markerPosition[1],
      place: address,
      notes: notes || "",
      expenses, // Include the expenses array
    };

    try {
      await addLocationToTrip(id, newLocation);
      toast.success("Location details saved!");
      setNotes("");
      setAmount("");
      setExpenseType("");
      setExpenses([]);
      setVisibleInput("");
      getTripById(id); 
    } catch (error) {
      console.error("Error updating location:", error);
      toast.error("Failed to save details.");
    }
  };

  const customIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  const LocationMarker = () => {
    useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng;
        const locationName = await getAddress(lat, lng);
        setMarkerPosition([lat, lng]);
        setAddress(locationName);
        setNotes("");
        setAmount("");
      },
    });
    return null;
  };

  const SearchField = () => {
    const map = useMap();
    const provider = new OpenStreetMapProvider();

    useEffect(() => {
      const searchControl = new GeoSearchControl({
        provider,
        style: "bar",
        showMarker: false,
        autoComplete: true,
      });

      map.addControl(searchControl);

      map.on("geosearch/showlocation", async (e) => {
        const { x, y } = e.location;
        const locationName = await getAddress(y, x);
        setMarkerPosition([y, x]);
        setAddress(locationName);
        setNotes("");
        setAmount("");
      });

      return () => map.removeControl(searchControl);
    }, [map]);

    return null;
  };

  const AdjustMapView = ({ startLocation, route }) => {
    const map = useMap();
  
    useEffect(() => {
      if (!startLocation) return;
  
      const bounds = L.latLngBounds([
        [startLocation.lat, startLocation.lng],
        ...route.map((loc) => [loc.lat, loc.lng]),
      ]);
  
      map.fitBounds(bounds, { padding: [50, 50] });
    }, [map, startLocation, route]);
  
    return null;
  };

  const prepareExpenseData = (tripState) => {
    if (!tripState?.map?.route) return [];
  
    // Aggregate expenses by expenseType
    const expenseMap = {};
  
    tripState.map.route.forEach((location) => {
      if (location.expenses && location.expenses.length > 0) {
        location.expenses.forEach((expense) => {
          if (expenseMap[expense.expenseType]) {
            expenseMap[expense.expenseType] += expense.amount;
          } else {
            expenseMap[expense.expenseType] = expense.amount;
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
  
  const expenseData = prepareExpenseData(tripState);
  const totalExpenses = expenseData.reduce((total, expense) => total + expense.value, 0);

  return (
    <div>
      <Navbar />
      <Sidebar />
      <div className="ml-80 mt-25 max-w-6xl mx-auto p-6 bg-white shadow-md rounded-md">
        {isLoading ? (
          <p className="text-gray-600">Loading...</p>
        ) : error ? (
          <p className="text-red-500">Error: {error}</p>
        ) : tripState ? (
          <>
            <h2 className="text-3xl font-bold mb-4">{tripState.title}</h2>
            <p className="text-lg"><span className="font-bold">Destination: </span>{tripState.destination}</p>
            <p className="text-lg"><span className="font-bold">Start Date: </span>{new Date(tripState.startDate).toDateString()}</p>
            <p className="text-lg"><span className="font-bold">End Date: </span>{new Date(tripState.endDate).toDateString()}</p>
            <p className="text-lg"><span className="font-bold">Budget: </span>₹{tripState.budget}</p>

            {tripState.map?.startLocation && (
              <MapContainer 
                center={[tripState.map.startLocation.lat, tripState.map.startLocation.lng]} 
                zoom={12} 
                style={{ height: "500px", width: "100%" }}
              >
                <AdjustMapView startLocation={tripState.map.startLocation} route={tripState.map.route || []} />
                <SearchField />
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationMarker />

                <Marker position={[tripState.map.startLocation.lat, tripState.map.startLocation.lng]} icon={customIcon}>
                  <Popup>Start Location</Popup>
                </Marker>

                {tripState.map.route?.map((loc, index) => (
                  <Marker key={index} position={[loc.lat, loc.lng]}>
                    <Popup>
                      {loc.place} <br />
                      Note: {loc.notes || "No notes"} <br />
                      {loc.expenses?.length > 0 && (
                      <div className="mt-2">
                        <h4 className="font-semibold text-gray-600">Expenses:</h4>
                        <ul className="text-sm">
                          {loc.expenses.map((expense, index) => (
                            <li key={index} className="flex justify-between">
                              <span>{expense.expenseType}</span>
                              <span className="font-bold">₹{expense.amount}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    </Popup>
                  </Marker>
                ))}

                <Polyline
                  positions={[
                    [tripState.map.startLocation.lat, tripState.map.startLocation.lng],
                    ...tripState.map.route.map((loc) => [loc.lat, loc.lng])
                  ]}
                  color="#4287f5"
                  weight={5}
                />

              {markerPosition && (
                <Marker position={markerPosition} icon={customIcon}>
                  <Popup>
                    <p className="text-sm font-semibold text-gray-700">{address}</p>
                    <textarea
                      className="w-full h-16 p-2 border rounded-lg"
                      placeholder="Write a note..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                    <div className="space-y-2">
                      <input
                        className="w-full p-2 border rounded-lg"
                        type="number"
                        placeholder="Amount Spent"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                      <select
                        className="w-full p-2 border rounded-lg"
                        value={expenseType}
                        onChange={(e) => setExpenseType(e.target.value)}
                      >
                        <option value="">Select Expense Type</option>
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Bills">Bills</option>
                        <option value="Other">Other</option>
                      </select>
                      <button
                        className="w-full p-2 bg-blue-500 text-white rounded-lg"
                        onClick={handleAddExpense}
                      >
                        Add Expense
                      </button>
                    </div>
                    <div className="mt-2">
                      <h4 className="font-semibold text-gray-600">Expenses:</h4>
                      <ul className="text-sm">
                        {expenses.map((expense, index) => (
                          <li key={index} className="flex justify-between">
                            <span>{expense.expenseType}</span>
                            <span className="font-bold">₹{expense.amount}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      className="w-full bg-blue-500 text-white p-2 rounded mt-2"
                      onClick={handleSaveDetails}
                    >
                      Save Location
                    </button>
                  </Popup>
                </Marker>
              )}
              </MapContainer>
            )}
          </>
        ) : (
          <p className="text-gray-600">Trip not found.</p>
        )}

        <div className="mt-6 w-[1000px]">
          <h3 className="text-xl font-bold mb-4">Expense Breakdown</h3>
          {expenseData.length > 0 ? ( // Check if there are expenses
            <>
            <p className="text-md mt-4">Total Expenses: ₹{totalExpenses}</p>
            <p className="text-md mt-4">Budget Amount Left: ₹{tripState.budget - totalExpenses}</p>
            <ExpensePieChart expenseData={expenseData} />
            </>
          ) : (
            <p className="text-gray-500">No expenses yet.</p> // Show message if no expenses
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
  
};

export default TripDetails;
