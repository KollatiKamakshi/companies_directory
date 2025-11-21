import axios from "axios";

export async function fetchCompanies() {
    try {
        const res = await axios.get("/companies.json", { timeout: 8000 });
        return res.data;
    } catch {
        throw new Error("Failed to load companies");
    }
}
