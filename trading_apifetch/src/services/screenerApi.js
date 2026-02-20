// src/services/screenerApi.js

const API_BASE_URL = 'http://localhost:5000/api/v1/'; // Use relative path for proxy
const USE_MOCK_DATA = false; // Switched to false to use real API
console.log("ewewe", API_BASE_URL)

// Keep mock data for fallback or testing if needed
const MOCK_DATA = [
    { symbol: "AAPL", name: "Apple Inc.", price: "150.25", change: "+1.2%", volume: "80M", sector: "Technology" },
    // ... (rest of mock data can remain as fallback)
];

/**
 * Search for companies by name or symbol
 * @param {string} query 
 * @returns {Promise<Array>}
 */
export const searchCompanies = async (query) => {
    if (USE_MOCK_DATA) {
        // ... mock logic ...
        return [];
    }

    try {
        const url = `${API_BASE_URL}/search/${encodeURIComponent(query)}`;
        console.log("Fetching search results from:", url); // Debug log

        const response = await fetch(url);

        if (!response.ok) {
            console.error("Search API response not OK:", response.status, response.statusText);
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        console.log("Search API data:", data); // Debug log
        return data;
    } catch (error) {
        console.error("API Error (Search):", error);
        return [];
    }
};

/**
 * Fetch detailed data for a specific company
 * @param {string} symbol 
 * @returns {Promise<Array>}
 */
export const fetchCompanyDetails = async (query) => {
    try {
        const url = `${API_BASE_URL}/company/${query}`;
        console.log("Fetching company details from:", url); // Debug log

        const response = await fetch(url);
        if (!response.ok) {
            console.error("Details API response not OK:", response.status);
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log("Details API data:", data); // Debug log
        return data; // Backend returns a single object
    } catch (error) {
        console.error("API Error (Details):", error);
        throw error;
    }
};
