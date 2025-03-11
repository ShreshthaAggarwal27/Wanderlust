import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api/trips";

const useTripStore = create((set, get) => ({
  trips: [],
  trip: null,
  isLoading: false,
  error: null,

  fetchTrips: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/my-trips`, { withCredentials: true });
      set({ trips: response.data.trips, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createTrip: async (tripData) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(`${API_URL}/create-trip`, tripData);
      
      if (response.status !== 201) {
        throw new Error("Trip creation failed");
      }
  
      set((state) => ({ 
        trips: [...state.trips, response.data], 
        isLoading: false 
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
      alert(`Error: ${error.message}`);  // Show error in UI
    }
  },

  getTripById: async (id) => {
    set({ isLoading: true });
    try {
      const response = await axios.get(`${API_URL}/my-trips/${id}`);
      set({ trip: response.data.trip, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  updateTrip: async (id, updatedData) => {
    set({ isLoading: true });
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData);
      set((state) => ({
        trips: state.trips.map((trip) => (trip._id === id ? response.data : trip)),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  deleteTrip: async (id) => {
    set({ isLoading: true });
    try {
      await axios.delete(`${API_URL}/${id}`);
      set((state) => ({
        trips: state.trips.filter((trip) => trip._id !== id),
        isLoading: false,
      }));
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // addLocationToTrip: async (id, newLocation) => {
  //   set({ isLoading: true });
  //   try {
  //     const { getTripById, updateTrip } = get(); // Get state functions

  //     // Fetch the latest trip data
  //     await getTripById(id); 
  //     const updatedTrip = get().trip; // Get updated trip after fetching

  //     if (!updatedTrip) throw new Error("Trip not found");

  //     // Ensure route exists before modifying
  //     const updatedRoute = [...(updatedTrip.map?.route || []), newLocation];

  //     // Update only the map.route field
  //     await updateTrip(id, { map: { ...updatedTrip.map, route: updatedRoute } });

  //   } catch (error) {
  //     set({ error: error.message, isLoading: false });
  //   }
  // },

  addLocationToTrip: async (id, newLocation) => {
    set({ isLoading: true });
    try {
      const { trip, updateTrip } = get(); // Use current state
  
      if (!trip) throw new Error("Trip not found");
  
      console.log("New Location:", newLocation); // Debugging
  
      // Ensure route exists before modifying
      const updatedRoute = [...(trip.map?.route || []), newLocation];
  
      console.log("Updated Route:", updatedRoute); // Debugging
  
      // Update only the map.route field
      await updateTrip(id, { 
        map: { 
          ...trip.map, // Preserve existing map fields
          route: updatedRoute, // Update only the route
        } 
      });
  
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

}));

export default useTripStore;
