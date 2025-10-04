import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents, Polyline } from "react-leaflet";
import { OpenStreetMapProvider, GeoSearchControl } from "leaflet-geosearch";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/assets/css/leaflet.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ExpensePieChart from "../components/ExpensePieChart";
import useTripStore from "../store/tripStore";
import useJournalStore from "../store/journalStore";
import useAuthStore from "../store/authStore";
import { ToastContainer, toast } from "react-toastify";

const TripDetails = () => {
  const { user } = useAuthStore();
  const { trip, getTripById, isLoading, error, addLocationToTrip } = useTripStore();
  const { journals, loading, journalError, fetchJournals, createJournal } = useJournalStore();
  const { id } = useParams();
  const [tripState, setTripState] = useState(null);
  const [markerPosition, setMarkerPosition] = useState(null);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [amount, setAmount] = useState(0);
  const [expenseType, setExpenseType] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [images, setImages] = useState([]); 
  const [journalContent, setJournalContent] = useState("");
  const [journalTitle, setJournalTitle] = useState("");
  const [journalTags, setJournalTags] = useState([]);
  const [journalImages, setJournalImages] = useState([]);

  useEffect(() => {
    if (id) {
      console.log("Fetching trip details for ID:", id);
      getTripById(id);
    }
  }, [id, getTripById]);

  useEffect(() => {
    setTripState(trip);
  }, [trip]);

  useEffect(() => {
    if (id) {
      fetchJournals(id); // Fetch journals for the trip or user
    }
  }, [id, fetchJournals]);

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
    setAmount(0);
    setExpenseType("");
  };

  const handleImageUpload = async (event) => {
    const files = event.target.files; // Array of selected files
    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]); // Append each file to FormData
    }

    try {
      // Send the files to the backend
      const response = await fetch("/api/trips/my-trip/upload-images", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload images");
      }

      const data = await response.json();
      const imageUrls = data.urls;

      setImages((prevImages) => [...prevImages, ...imageUrls]);
      toast.success("Images uploaded successfully!");
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error("Failed to upload images. Try again.");
    }
  };

  const handleSaveDetails = async () => {
    if (!markerPosition) return;

    const newLocation = {
      lat: markerPosition[0],
      lng: markerPosition[1],
      place: address,
      notes: notes || "",
      expenses,
      images, // You can add images here if needed
    };

    try {
      await addLocationToTrip(id, newLocation);
      toast.success("Location details saved!");
      setNotes("");
      setAmount(0);
      setExpenseType("");
      setExpenses([]);
      setImages([]);
      getTripById(id); // Refresh the trip data
    } catch (error) {
      console.error("Error updating location:", error);
      toast.error("Failed to save details.");
    }
  };

  const customIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  const LocationMarker = () => {
    useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng;
        const locationName = await getAddress(lat, lng);
        setMarkerPosition([lat, lng]);
        setAddress(locationName);
        setNotes("");
        setAmount(0);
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
        setAmount(0);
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
    tripState.map.startLocation.expenses.forEach((expense) => {
      if (expenseMap[expense.expenseType]) {
        expenseMap[expense.expenseType] += expense.amount;
      } else {
        expenseMap[expense.expenseType] = expense.amount;
      }
    });
    tripState.map.route.forEach((location) => {
      if (location.expenses && location.expenses.length > 0) {
        location.expenses.forEach((expense) => {
          if (expenseMap[expense.expenseType]) {
            expenseMap[expense.expenseType] += expense.amount !== null ? Number(expense.amount) : 0;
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

  const handleSaveJournal = async () => {
    if (!journalTitle || !journalContent) {
      toast.error("Please enter a title and journal content.");
      return;
    }
  
    const formData = new FormData();
    formData.append("userId", user._id);
    formData.append("tripId", id);
    formData.append("type", "trip");
    formData.append("title", journalTitle);
    formData.append("content", journalContent);
    formData.append("tags", journalTags.split(",").map((tag) => tag.trim()));
    journalImages.forEach((image) => formData.append("images", image));
  
    try {
      await createJournal(formData);
      toast.success("Journal saved successfully!");
      setJournalTitle("");
      setJournalContent("");
      setJournalTags("");
      setJournalImages([]);
      fetchJournals(id); // Refresh the journals list
    } catch (error) {
      console.error("Error saving journal:", error);
      toast.error("Failed to save journal. Try again.");
    }
  };

  console.log("Journals:", journals);

    // Ensure journals is an array before sorting
    const sortedJournals = Array.isArray(journals)
      ? [...journals].sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn))
      : [];

      const getAllTripImages = () => {
        if (!tripState?.map) return [];
    
        const images = [];
    
        // Add images from the start location
        if (tripState.map.startLocation?.images) {
          images.push(...tripState.map.startLocation.images);
        }
    
        // Add images from each location in the route
        if (tripState.map.route) {
          tripState.map.route.forEach((location) => {
            if (location.images) {
              images.push(...location.images);
            }
          });
        }
    
        return images;
      };
    
      const tripImages = getAllTripImages();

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
                zoom={8}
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
                      {loc.images?.length > 0 && (
                        <div className="mt-2">
                          <h4 className="font-semibold text-gray-600">Images:</h4>
                          <div className="flex flex-wrap gap-2">
                            {loc.images.map((image, index) => (
                              <img
                                key={index}
                                src={image}
                                alt={`Location Image ${index + 1}`}
                                className="w-24 h-24 object-cover rounded-lg"
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </Popup>
                  </Marker>
                ))}

                <Polyline
                  positions={[
                    [tripState.map.startLocation.lat, tripState.map.startLocation.lng],
                    ...tripState.map.route.map((loc) => [loc.lat, loc.lng]),
                  ]}
                  color="#4287f5"
                  weight={5}
                />

                {markerPosition && (
                  <Marker position={markerPosition} icon={customIcon}>
                    <Popup className="w-80">
                      {/* Location Address */}
                      <p className="text-sm font-semibold text-gray-700 mb-4">{address}</p>

                      {/* Notes Section */}
                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-gray-700 mb-2">Notes</h4>
                        <textarea
                          className="w-full h-20 p-2 border rounded-lg resize-none"
                          placeholder="Write a note..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>

                      {/* Images Section */}
                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-gray-700 mb-2">Add Images</h4>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleImageUpload(e)}
                          className="w-full p-2 border rounded-lg"
                        />
                        {images.length > 0 && (
                          <div className="mt-2">
                            <h4 className="text-sm font-bold text-gray-700 mb-2">Uploaded Images</h4>
                            <div className="flex flex-wrap gap-2">
                              {images.map((image, index) => (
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

                      {/* Expenses Section */}
                      <div className="mb-4">
                        <h4 className="text-sm font-bold text-gray-700 mb-2">Add Expense</h4>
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
                            className="w-full p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                            onClick={handleAddExpense}
                          >
                            Add Expense
                          </button>
                        </div>
                      </div>

                      {/* Display Added Expenses */}
                      {expenses.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-bold text-gray-700 mb-2">Expenses</h4>
                          <ul className="text-sm">
                            {expenses.map((expense, index) => (
                              <li key={index} className="flex justify-between">
                                <span>{expense.expenseType}</span>
                                <span className="font-bold">₹{expense.amount}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Save Button */}
                      <button
                        className="w-full bg-green-500 text-white p-2 rounded-lg hover:bg-green-600"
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
          {expenseData.length > 0 ? (
            <>
              <p className="text-md mt-4">Total Expenses: ₹{totalExpenses}</p>
              <p className="text-md mt-4">Budget Amount Left: ₹{tripState.budget - totalExpenses}</p>
              <ExpensePieChart expenseData={expenseData} />
            </>
          ) : (
            <p className="text-gray-500">No expenses yet.</p>
          )}
        </div>

        {/* Journal Section */}
        <div className="mt-6">
          <h3 className="text-xl font-bold mb-4">Trip Journal</h3>
          <input
            type="text"
            className="w-full p-2 border rounded-lg mb-2"
            placeholder="Journal Title"
            value={journalTitle}
            onChange={(e) => setJournalTitle(e.target.value)}
          />
          <textarea
            className="w-full h-40 p-2 border rounded-lg resize-none mb-2"
            placeholder="Write your trip journal here..."
            value={journalContent}
            onChange={(e) => setJournalContent(e.target.value)}
          />
          <input
            type="text"
            className="w-full p-2 border rounded-lg mb-2"
            placeholder="Tags (comma-separated)"
            value={journalTags}
            onChange={(e) => setJournalTags(e.target.value)}
          />
          <input
            type="file"
            multiple
            onChange={(e) => setJournalImages([...e.target.files])}
            className="w-full p-2 border rounded-lg mb-2"
          />
          <button
            className="mt-2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            onClick={handleSaveJournal}
          >
            Save Journal
          </button>
        </div>

        {/* Display Journals */}
        <div className="mt-6">
          <h3 className="text-xl font-bold mb-4">Journals</h3>
          {loading ? (
            <p className="text-gray-600">Loading journals...</p>
          ) : journalError ? (
            <p className="text-red-500">{journalError}</p>
          ) : sortedJournals.length > 0 ? (
            sortedJournals.map((journal) => (
              <div key={journal._id} className="mb-4 p-4 border rounded-lg">
                <h4 className="text-lg font-bold">{journal.title}</h4>
                <p className="text-gray-700">{journal.content}</p>
                {journal.tags.length > 0 && (
                  <div className="mt-2">
                    <h4 className="text-sm font-bold text-gray-600">Tags:</h4>
                    <ul className="flex flex-wrap gap-2">
                      {journal.tags.map((tag, index) => (
                        <li key={index} className="bg-gray-200 px-2 py-1 rounded-lg text-sm">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {journal.images.length > 0 && (
                  <div className="mt-2">
                    <h4 className="text-sm font-bold text-gray-600">Images:</h4>
                    <div className="flex flex-wrap gap-2">
                      {journal.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Journal Image ${index + 1}`}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  Created on: {new Date(journal.createdOn).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No journals yet.</p>
          )}
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-bold mb-4">Trip Images</h3>
          {tripImages.length > 0 ? (
            <div className="grid grid-cols-3 gap-4">
              {tripImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Trip Image ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg"
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No images uploaded yet.</p>
          )}
        </div>        
      </div>
      <ToastContainer />
    </div>
  );
};

export default TripDetails;