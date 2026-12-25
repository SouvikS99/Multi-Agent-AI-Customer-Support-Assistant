import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Automatically attach JWT
API.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);

// Global error handler
API.interceptors.response.use(

    (response) => response,

    (error) => {

        // A 401 from login means a wrong password, not an expired session
        const isAuthRequest = error.config?.url?.startsWith("/auth/");

        if (error.response?.status === 401 && !isAuthRequest) {

            localStorage.removeItem("token");

            window.location.href = "/login";
        }

        return Promise.reject(error);
    }

);

export default API;