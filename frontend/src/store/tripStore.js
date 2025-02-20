import { create } from "zustand";
import axios from "axios";

const API_URL = "http://localhost:5000/api/trips";

const useTripStore = create((set) => ({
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
      const response = await axios.get(`${API_URL}/${id}`);
      set({ trip: response.data, isLoading: false });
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
}));

export default useTripStore;
