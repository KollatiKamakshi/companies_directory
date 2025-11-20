// src/api/api.js
import axios from 'axios';

const API_URL = 'http://localhost:4000/companies'; // static JSON in public folder

export async function fetchCompanies() {
    try {
        const res = await axios.get(API_URL, { timeout: 8000 });
        return res.data;
    } catch (err) {
        // Normalize error
        throw new Error(err.response?.statusText || err.message || 'Failed to fetch companies');
    }
}
