// src/api/api.js
import axios from "axios";

// Vite usa import.meta.env, NO process.env
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 15000,
    headers: { "Content-Type": "application/json" }
});

// Interceptor para ATTACH TOKEN si existe en localStorage
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Interceptor para RESPUESTA
api.interceptors.response.use(
    (res) => res.data, // Siempre devuelve solo data
    (error) => {
        const status = error?.response?.status;
        const message =
            error?.response?.data?.message || error.message || "Error desconocido";

        return Promise.reject({ status, message });
    }
);

export default api;

