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
    map: { startLocation: {}, route: [] },
  });

  const [markerPosition, setMarkerPosition] = useState(null);
  const [visibleInput, setVisibleInput] = useState(""); 
  const [address, setAddress] = useState(""); 

  const navigate = useNavigate();
  const { isLoading, createTrip } = useTripStore();

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    try {
      await createTrip(trip);
      toast.success("Trip created successfully!");
      navigate("/my-trips");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create trip. Try again.");
      alert("Failed to create trip. Try again.");
    }
  };

  return (
    <div className="p-4 space-y-6 max-w-4xl mx-auto">
      <Navbar />
      <Sidebar />
      <div className="ml-40 mt-20 mx-auto">
        <h1 className="text-3xl font-bold text-center">Create a New Trip</h1>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <input
            className="p-3 col-span-2 border rounded-lg w-full"
            type="text"
            placeholder="Trip Title"
            value={trip.title}
            onChange={(e) => setTrip({ ...trip, title: e.target.value })}
          />
          <input
            className="p-3 border rounded-lg w-full"
            type="date"
            value={trip.startDate}
            min={new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0]} 
            onChange={(e) => setTrip({ ...trip, startDate: e.target.value })}
          />
          <input
            className="p-3 border rounded-lg w-full"
            type="date"
            value={trip.endDate}
            min={trip.startDate || new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0]}
            onChange={(e) => setTrip({ ...trip, endDate: e.target.value })}
          />
        </div>
        <input
            className="mt-5 p-3 border rounded-lg w-full"
            type="number"
            placeholder="Budget"
            value={trip.budget}
            onChange={(e) => setTrip({ ...trip, budget: Number(e.target.value) })}
          />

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
                        className="w-full h-16 p-2 border rounded-lg"
                        placeholder="Write a note..."
                        value={trip.map.startLocation?.notes || ""}
                        onChange={(e) => 
                          setTrip(prev => ({ 
                            ...prev, 
                            map: { 
                              ...prev.map, 
                              startLocation: { 
                                ...prev.map.startLocation, 
                                notes: e.target.value, 
                              } 
                            } 
                          }))
                        }
                      />
                    )}

                    {visibleInput === "amount" && (
                      <input
                        className="w-full p-2 border rounded-lg"
                        type="number"
                        placeholder="Amount Spent"
                        value={trip.map.startLocation?.amount || 0}
                        onChange={(e) => 
                          setTrip(prev => ({ 
                            ...prev, 
                            map: { 
                              ...prev.map, 
                              startLocation: { 
                                ...prev.map.startLocation, 
                                amount: Number(e.target.value), 
                              } 
                            } 
                          }))
                        }
                      />
                    )}

                    {visibleInput === "image" && (
                      <input
                        className="w-full p-2 border rounded-lg"
                        type="file"
                      />
                    )}
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>

        <motion.button className="mt-5 p-3 w-[300px] text-white bg-blue-600 rounded-lg" onClick={handleCreateTrip}>
          {isLoading ? <Loader className="animate-spin mx-auto" size={24} /> : "Create Trip"}
        </motion.button>
      </div>
      <ToastContainer />
    </div>
  );
}
