import axios from "axios";

const API_KEY =  '5dfb66b459mshdbe72713178cfffp107c27jsn7e2fdc40852e'; // Replace with your actual API key
const BASE_URL = "https://wft-geo-db.p.rapidapi.com/v1/geo";

// Create an axios instance for GeoDB
const geoDB = axios.create({
  baseURL: BASE_URL,
  headers: {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
  },
});

// Function to fetch top cities for travel recommendations
export const getRecommendedTrips = async () => {
  try {
    const response = await geoDB.get("/cities", {
      params: {
        countryIds: "IN,US,FR,IT,JP", // Fetch cities from popular countries
        sort: "-population", // Sort by largest population (popular cities)
        limit: 6, // Limit to 6 cities
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Error fetching recommended trips:", error);
    return [];
  }
};
