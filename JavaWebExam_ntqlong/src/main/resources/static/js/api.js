const API_CONFIG = {
    baseURL: 'http://localhost:8086/api/v1', 
};
const api = async (endpoint, options = {}) => {
    const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, options);
    if (response.status === 401) {
        window.location.replace("/login");
        throw new Error("Unauthorized");
    }

    return response;
}