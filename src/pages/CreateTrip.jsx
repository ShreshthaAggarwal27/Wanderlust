import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "framer-motion";
import { v4 as uuidv4 } from "uuid";

const colors = ["#FF6B6B", "#6BFF6B", "#6B6BFF", "#FFFF6B", "#FF6BFF"];

const LocationMarker = ({ addNote }) => {
  useMapEvents({
    click(e) {
      addNote(e.latlng);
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
    notes: [],
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const addNote = (latlng) => {
    const newNote = {
      id: uuidv4(),
      text: "",
      latlng,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    setTrip((prev) => ({ ...prev, notes: [...prev.notes, newNote] }));
  };

  const updateNote = (id, text) => {
    setTrip((prev) => ({
      ...prev,
      notes: prev.notes.map((note) => (note.id === id ? { ...note, text } : note)),
    }));
  };

  const handleCreateTrip = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center">Create a New Trip</h1>
      <div className="grid grid-cols-2 gap-4">
        <input
          className="p-3 border rounded-lg w-full"
          type="text"
          placeholder="Trip Title"
          value={trip.title}
          onChange={(e) => setTrip({ ...trip, title: e.target.value })}
        />
        <input
          className="p-3 border rounded-lg w-full"
          type="text"
          placeholder="Destination"
          value={trip.destination}
          onChange={(e) => setTrip({ ...trip, destination: e.target.value })}
        />
        <input
          className="p-3 border rounded-lg w-full"
          type="date"
          value={trip.startDate}
          onChange={(e) => setTrip({ ...trip, startDate: e.target.value })}
        />
        <input
          className="p-3 border rounded-lg w-full"
          type="date"
          value={trip.endDate}
          onChange={(e) => setTrip({ ...trip, endDate: e.target.value })}
        />
      </div>

      <div className="h-80 border rounded-lg overflow-hidden relative">
        <MapContainer center={[20, 78]} zoom={5} className="w-full h-full">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker addNote={addNote} />
          {trip.notes.map((note) => (
            <Marker key={note.id} position={note.latlng}>
              <Popup>
                <textarea
                  className="w-40 h-20 p-2 border rounded-lg"
                  placeholder="Write note..."
                  value={note.text}
                  onChange={(e) => updateNote(note.id, e.target.value)}
                  style={{ backgroundColor: note.color }}
                />
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <motion.div
        className="p-3 text-center text-white bg-blue-600 rounded-lg cursor-pointer"
        whileTap={{ scale: 0.95 }}
        onClick={handleCreateTrip}
      >
        Create Trip
      </motion.div>

      {showSuccess && (
        <div className="fixed top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          Trip created successfully!
        </div>
      )}
    </div>
  );
}
