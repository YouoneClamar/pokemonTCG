import axios from "axios";

const API = axios.create({
  baseURL: "https://api.pokemontcg.io/v2",
});

// Search cards by query (e.g., name:pikachu)
export const getCards = async (query) => {
  try {
    const response = await API.get(`/cards?q=${query}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cards:", error);
    return { data: [] };
  }
};
