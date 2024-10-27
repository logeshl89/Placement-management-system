// frontend/src/axios.js
import axios from "axios";

const instance = axios.create({
    baseURL: "http://localhost:5000", // Your backend base URL
});

// Add a request interceptor to add the token to every request
instance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token"); // Assuming you store token in localStorage
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default instance;
