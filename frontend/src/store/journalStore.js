import { create } from "zustand";

const API_URL = "http://localhost:5000/api/journals";

const useJournalStore = create((set) => ({
  journals: [],
  loading: false,
  journalError: null,

  // Fetch all journals for a user
  fetchJournals: async (userId) => {
    set({ loading: true, journalError: null });
    try {
      const response = await fetch(`${API_URL}/user/${userId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      set({ journals: Array.isArray(data) ? data : [], loading: false });
    } catch (error) {
      console.error("Error fetching journals:", error);
      set({ journalError: "Failed to fetch journals", loading: false });
    }
  },

  // Create a new journal
  createJournal: async (journalData) => {
    set({ loading: true, journalError: null });
    try {
      const response = await fetch(`${API_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(journalData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      set((state) => ({ journals: [...state.journals, data], loading: false }));
    } catch (error) {
      console.error("Error creating journal:", error);
      set({ journalError: "Failed to create journal", loading: false });
    }
  },

  // Update a journal
  updateJournal: async (journalId, updatedData) => {
    set({ loading: true, journalError: null });
    try {
      const response = await fetch(`${API_URL}/${journalId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      set((state) => ({
        journals: state.journals.map((journal) =>
          journal._id === journalId ? data : journal
        ),
        loading: false,
      }));
    } catch (error) {
      console.error("Error updating journal:", error);
      set({ journalError: "Failed to update journal", loading: false });
    }
  },

  // Delete a journal
  deleteJournal: async (journalId) => {
    set({ loading: true, journalError: null });
    try {
      const response = await fetch(`${API_URL}/${journalId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      set((state) => ({
        journals: state.journals.filter((journal) => journal._id !== journalId),
        loading: false,
      }));
    } catch (error) {
      console.error("Error deleting journal:", error);
      set({ journalError: "Failed to delete journal", loading: false });
    }
  },
}));

export default useJournalStore;