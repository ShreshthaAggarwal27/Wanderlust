import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/assets/css/leaflet.css";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import { Loader } from "lucide-react";
import useTripStore from "../store/tripStore";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar"

const colors = ["#FF6B6B", "#6BFF6B", "#6B6BFF", "#FFFF6B", "#FF6BFF"];

const getAddress = async (lat, lng, setTrip) => {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
  const response = await fetch(url);
  const data = await response.json();
  const address = data.display_name || "Unknown location";
  setTrip((prev) => ({ ...prev, destination: address, location: {lat: lat, lng: lng} }));
};

const SearchField = ({ setTrip, setMarkerPosition }) => {
  const map = useMap();
  const provider = new OpenStreetMapProvider();

  useEffect(() => {
    const searchControl = new GeoSearchControl({
      provider,
      style: "bar",
      showMarker: false, // Prevent default marker creation
      autoComplete: true,
    });

    map.addControl(searchControl);

    map.on("geosearch/showlocation", async (e) => {
      const { x, y, label } = e.location;
      setMarkerPosition([y, x]); // Update marker position
      await getAddress(y, x, setTrip); // Fetch and update address
    });

    return () => map.removeControl(searchControl);
  }, [map, setTrip, setMarkerPosition]);

  return null;
};

const LocationMarker = ({ setMarkerPosition, setTrip }) => {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setMarkerPosition([lat, lng]); // Set marker at clicked location
      await getAddress(lat, lng, setTrip); // Update address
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
    location:{
      lat: "",
      lng: "",
    }
  });

  const [markerPosition, setMarkerPosition] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [note, setNote] = useState("");

  const navigate = useNavigate();

  const {isLoading, error, createTrip} = useTripStore();

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    try {
      await createTrip(trip); // Send state `trip` directly
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      navigate("/my-trips");
    } catch (error) {
      console.log(error);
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
          onChange={(e) => setTrip({ ...trip, startDate: e.target.value })}
          onFocus={(e) => (e.target.type = "date")}
          onBlur={(e) => (e.target.type = trip.startDate ? "date" : "text")}
          placeholder="Start Date"
        />
        <input
          className="p-3 border rounded-lg w-full"
          type="date"
          value={trip.endDate}
          onChange={(e) => setTrip({ ...trip, endDate: e.target.value })}
          onFocus={(e) => (e.target.type = "date")}
          onBlur={(e) => (e.target.type = trip.endDate ? "date" : "text")}
          placeholder="End Date"
        />
      </div>

      <p className="mt-5 text-lg font-medium">
        Destination: <span className="text-blue-600">{trip.destination || "Not selected"}</span>
      </p>

      <div className="mt-5 h-80 border rounded-lg overflow-hidden relative">
        <MapContainer center={[20, 78]} zoom={5} className="w-full h-full">
          <SearchField setTrip={setTrip} setMarkerPosition={setMarkerPosition} />
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker setMarkerPosition={setMarkerPosition} setTrip={setTrip} />
          {markerPosition && (
            <Marker
              position={markerPosition}
              draggable={true}
              eventHandlers={{
                dragend: async (e) => {
                  const { lat, lng } = e.target.getLatLng();
                  setMarkerPosition([lat, lng]);
                  await getAddress(lat, lng, setTrip);
                },
              }}
            >
              <Popup>
                <textarea
                  className="w-40 h-20 p-2 border rounded-lg"
                  placeholder="Write note..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      {error && <p className='text-red-500 font-semibold mt-2'>{error}</p>}

      <motion.div
        className="mt-5 p-3 text-center text-white bg-blue-600 rounded-lg cursor-pointer"
        whileTap={{ scale: 0.95 }}
        onClick={handleCreateTrip}
      >
        {isLoading ? <Loader className="animate-spin mx-auto" size={24} /> : "Create Trip"}
      </motion.div>

      {showSuccess && (
        <div className="fixed top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          Trip created successfully!
        </div>
      )}
      </div>
    </div>
  );
}
