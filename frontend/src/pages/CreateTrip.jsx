import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/assets/css/leaflet.css";
import { motion } from "framer-motion";
import { Loader, FileText, DollarSign, Image as ImageIcon, ArrowLeft } from "lucide-react";
import useTripStore from "../store/tripStore";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { ToastContainer, toast } from 'react-toastify';

const getAddress = async (lat, lng, setTrip, setAddress) => {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch address");
    const data = await response.json();
    const address = data.display_name || "Unknown location";

    setTrip(prev => ({ 
      ...prev, 
      destination: address, 
      map: { ...prev.map, startLocation: { lat, lng } }
    }));
    setAddress(address);
  } catch (error) {
    console.error("Error fetching address:", error);
    toast.error("Failed to fetch address. Try again.");
  }
};


const SearchField = ({ setTrip, setMarkerPosition, setAddress }) => {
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
      setMarkerPosition([y, x]);
      await getAddress(y, x, setTrip, setAddress);
    });

    return () => map.removeControl(searchControl);
  }, [map, setTrip, setMarkerPosition, setAddress]);

  return null;
};

const LocationMarker = ({ setMarkerPosition, setTrip, setAddress }) => {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setMarkerPosition([lat, lng]);
      await getAddress(lat, lng, setTrip, setAddress);
    },
  });
  return null;
};

export default function CreateTrip() {

  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    map: {
      startLocation: { lat: null, lng: null, notes: "", expenses: [], images: [] },
      route: []
    }
  });
  

  const [markerPosition, setMarkerPosition] = useState(null);
  const [visibleInput, setVisibleInput] = useState(""); 
  const [address, setAddress] = useState(""); 
  const [newExpense, setNewExpense] = useState({ amount: "", expenseType: "" });

  const navigate = useNavigate();
  const { isLoading, createTrip } = useTripStore();

  const handleImageUpload = async (event) => {
    const files = event.target.files; // Array of selected files
    const formData = new FormData();
  
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]); // Append each file to FormData
    }
  
    try {
      // Send the files to the backend
      const response = await fetch("http://localhost:5000/api/trips/my-trip/upload-images", {
        method: "POST",
        body: formData,
      });
  
      if (!response.ok) {
        throw new Error("Failed to upload images");
      }
  
      const data = await response.json();
      const imageUrls = data.urls;
  
      // Update the trip state with the new image URLs
      setTrip((prev) => ({
        ...prev,
        map: {
          ...prev.map,
          startLocation: {
            ...prev.map.startLocation,
            images: [...prev.map.startLocation.images || [], ...imageUrls],
          },
        },
      }));
  
      toast.success("Images uploaded successfully!");
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Failed to upload images. Try again.");
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    try {
      await createTrip(trip);
      toast.success("Trip created successfully!");
      navigate(`/my-trips/`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to create trip. Try again.");
    }
  };


  return (
  <div className="p-4 space-y-6 max-w-4xl mx-auto">
    <Navbar />
    <Sidebar />
    <div className="ml-40 mt-20 mx-auto">
      <h1 className="text-3xl font-bold text-center">Create a New Trip</h1>

      {/* Trip Title */}
      <input
        className="mt-5 p-3 col-span-2 border rounded-lg w-full"
        type="text"
        placeholder="Trip Title"
        value={trip.title}
        onChange={(e) => setTrip({ ...trip, title: e.target.value })}
      />

      {/* Start Date and End Date */}
      <div className="mt-5 grid grid-cols-2 gap-4">
        {/* Start Date */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Start Date</label>
          <input
            className="p-3 border rounded-lg w-full"
            type="date"
            placeholder="Select Start Date"
            value={trip.startDate}
            min={new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0]} // Minimum date is 2 days from now
            onChange={(e) => setTrip({ ...trip, startDate: e.target.value })}
          />
        </div>

        {/* End Date */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">End Date</label>
          <input
            className="p-3 border rounded-lg w-full"
            type="date"
            placeholder="Select End Date"
            value={trip.endDate}
            min={trip.startDate || new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0]} // Minimum date is 3 days from now or after start date
            onChange={(e) => setTrip({ ...trip, endDate: e.target.value })}
          />
        </div>
      </div>

      {/* Budget */}
      <input
        className="mt-5 p-3 border rounded-lg w-full"
        type="number"
        placeholder="Budget"
        value={trip.budget}
        onChange={(e) => setTrip({ ...trip, budget: Number(e.target.value) })}
      />

      {/* Destination */}
      <p className="mt-5 text-lg font-medium">
        Destination: <span className="text-blue-600">{trip.destination || "Not selected"}</span>
      </p>

        <div className="mt-5 h-80 border rounded-lg overflow-hidden relative">
          <MapContainer center={[20, 78]} zoom={5} className="w-full h-full">
            <SearchField setTrip={setTrip} setMarkerPosition={setMarkerPosition} setAddress={setAddress} />
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker setMarkerPosition={setMarkerPosition} setTrip={setTrip} setAddress={setAddress} />

            {markerPosition && (
              <Marker position={markerPosition} draggable={true}
                eventHandlers={{
                  dragend: async (e) => {
                    const { lat, lng } = e.target.getLatLng();
                    setMarkerPosition([lat, lng]);
                    await getAddress(lat, lng, setTrip, setAddress);
                  },
                }}
              >
                <Popup>
                  <div className="popup-container">
                    {visibleInput === "" && (
                      <>
                        <p className="text-sm font-semibold text-gray-700">{address}</p>
                        <div className="flex justify-between my-2">
                        <button onClick={(e) => { 
                          e.stopPropagation(); // Prevents the map from registering the click
                          setVisibleInput("note");
                        }}>
                          <FileText className="text-blue-500" size={24} />
                        </button>

                        <button onClick={(e) => { 
                          e.stopPropagation();
                          setVisibleInput("amount");
                        }}>
                          <DollarSign className="text-green-500" size={24} />
                        </button>

                        <button onClick={(e) => { 
                          e.stopPropagation();
                          setVisibleInput("image");
                        }}>
                          <ImageIcon className="text-purple-500" size={24} />
                        </button>
                        </div>
                      </>
                    )}

                    {visibleInput !== "" && (
                      <button
                        className="flex items-center text-gray-500 mb-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          setVisibleInput("");
                        }}>
                        <ArrowLeft size={20} className="mr-1" /> Back
                      </button>
                    )}

                    {visibleInput === "note" && (
                      <textarea
                        className="w-76 p-2 border rounded-lg"
                        placeholder="Add a note..."
                        rows="4"
                        value={trip.map.startLocation.notes}
                        onChange={(e) => setTrip({ ...trip, map: {...trip.map, startLocation:{...trip.map.startLocation, notes: e.target.value}} })}
                      />
                    )}


                    {visibleInput === "amount" && (
                    <div>
                      {trip.map.startLocation.expenses?.length > 0 && (
                        <div className="mt-2">
                          <h4 className="font-semibold text-gray-600">Expenses:</h4>
                          <ul className="text-sm">
                            {trip.map.startLocation.expenses.map((expense, index) => (
                              <li key={index} className="flex justify-between">
                                <span>{expense.expenseType}</span>
                                <span className="font-bold">₹{expense.amount}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="space-y-2">
                        <input
                          className="w-full p-2 border rounded-lg"
                          type="number"
                          placeholder="Amount Spent"
                          value={newExpense?.amount || ""}
                          onChange={(e) =>
                            setNewExpense({ ...newExpense, amount: Number(e.target.value) })
                          }
                        />
                        <select
                          className="w-full p-2 border rounded-lg"
                          value={newExpense?.expenseType || ""}
                          onChange={(e) => {
                            const value = e.target.value;
                            setNewExpense({ ...newExpense, expenseType: value });
                          }}
                        >
                          <option value="">Select Expense Type</option>
                          <option value="Food">Food</option>
                          <option value="Transport">Transport</option>
                          <option value="Shopping">Shopping</option>
                          <option value="Entertainment">Entertainment</option>
                          <option value="Bills">Bills</option>
                          <option value="Other">Other</option>
                        </select>

                        {newExpense?.expenseType === "Other" && (
                          <input
                            className="w-full p-2 border rounded-lg mt-2"
                            type="text"
                            placeholder="Enter custom expense type"
                            value={newExpense?.customExpense || ""}
                            onChange={(e) =>
                              setNewExpense({ ...newExpense, customExpense: e.target.value })
                            }
                          />
                        )}

                        <button
                          className="w-full p-2 bg-blue-500 text-white rounded-lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTrip((prev) => ({
                              ...prev,
                              map: {
                                ...prev.map,
                                startLocation: {
                                  ...prev.map.startLocation,
                                  expenses: [...(prev.map.startLocation.expenses || []), newExpense],
                                },
                              },
                            }));
                            setNewExpense({ amount: "", expenseType: "" });
                          }}
                        >
                          Add Expense
                        </button>
                      </div>
                    </div>
                  )}
                  {visibleInput === "image" && (
                    <input
                      className="w-full p-2 border rounded-lg"
                      type="file"
                      multiple
                      onChange={handleImageUpload}
                    />
                  )}
                  {/* Display uploaded images */}
                  {trip.map.startLocation.images?.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-semibold">Uploaded Images:</h4>
                      <div className="flex flex-wrap gap-2">
                        {trip.map.startLocation.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Uploaded Image ${index + 1}`}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        <motion.button 
          className="mt-5 p-3 w-[710px] text-white bg-blue-600 rounded-lg" 
          onClick={handleCreateTrip}
        >
          {isLoading ? <Loader className="animate-spin mx-auto" size={24} /> : "Create Trip"}
        </motion.button>

      </div>
      <ToastContainer />
    </div>
  );
}
