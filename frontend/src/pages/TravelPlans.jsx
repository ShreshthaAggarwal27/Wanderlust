import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const TravelPlans = () => {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({ title: "", location: "", date: "", lat: null, lng: null });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const storedPlans = JSON.parse(localStorage.getItem("travelPlans"));
    if (storedPlans) setPlans(storedPlans);
  }, []);

  useEffect(() => {
    localStorage.setItem("travelPlans", JSON.stringify(plans));
  }, [plans]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdatePlan = () => {
    if (editingIndex !== null) {
      const updatedPlans = [...plans];
      updatedPlans[editingIndex] = form;
      setPlans(updatedPlans);
      setEditingIndex(null);
    } else {
      setPlans([...plans, form]);
    }
    setForm({ title: "", location: "", date: "", lat: null, lng: null });
  };

  const handleEdit = (index) => {
    setForm(plans[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    setPlans(plans.filter((_, i) => i !== index));
  };

  function LocationMarker() {
    useMapEvents({
      click(e) {
        setForm((prev) => ({ ...prev, lat: e.latlng.lat, lng: e.latlng.lng }));
      },
    });
    return form.lat && form.lng ? <Marker position={[form.lat, form.lng]} /> : null;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Travel Plans</h1>
      <div className="mb-4 space-y-2">
        <input
          className="w-full p-2 border rounded"
          type="text"
          name="title"
          placeholder="Trip Title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded"
          type="text"
          name="location"
          placeholder="Destination"
          value={form.location}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
        <div className="relative w-full h-64 border rounded">
          <MapContainer center={[20, 78]} zoom={4} className="w-full h-full rounded">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker />
          </MapContainer>
        </div>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded mt-2 w-full"
          onClick={handleAddOrUpdatePlan}
        >
          {editingIndex !== null ? "Update Plan" : "Add Plan"}
        </button>
      </div>
      <div className="space-y-4">
        {plans.map((plan, index) => (
          <div key={index} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{plan.title}</h2>
            <p className="text-gray-700">📍 {plan.location}</p>
            <p className="text-gray-700">📅 {plan.date}</p>
            {plan.lat && plan.lng && (
              <p className="text-sm text-gray-500">Coordinates: {plan.lat}, {plan.lng}</p>
            )}
            <div className="flex gap-2 mt-2">
              <button className="text-green-600" onClick={() => handleEdit(index)}>✏️ Edit</button>
              <button className="text-red-600" onClick={() => handleDelete(index)}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelPlans;
