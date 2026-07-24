import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
    baseURL: "https://api.coinswitchpay.in",
    // baseURL: "http://localhost:8191",
    headers: {
        "Content-Type": "application/json",
    },
});

// ✅ Request Interceptor
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token") || sessionStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ Response Interceptor
api.interceptors.response.use(
    (response) => {
        const res = response.data;
        const method = response.config.method.toUpperCase();

        // 1. Agar backend error: false bheje aur message ho
        // Logic: Sirf POST/PUT/DELETE par success toast dikhao, GET par nahi.
        if (res?.error === false && res?.message && method !== "GET") {
            toast.success(res.message, {
                position: "top-right",
                autoClose: 3000,
            });
        }

        // 2. Agar backend error: true bheje (Status 200 hone par bhi)
        if (res?.error === true) {
            toast.error(res.message || "Action failed!", {
                position: "top-right",
            });
            return Promise.reject(res);
        }

        return response;
    },
    (error) => {
        // 3. HTTP Errors (400, 401, 404, 500 etc.)
        const res = error.response?.data;
        const message = res?.message || error.message || "Network/Server Error";

        // 401 Unauthorized handle karein (Token expire case)
        if (error.response?.status === 401) {
            toast.warn("Session expired. Please login again.");
            localStorage.clear();
            sessionStorage.clear();
            setTimeout(() => {
                window.location.href = "/login";
            }, 1500);
        } else {
            // Baaki saare HTTP errors ke liye toast
            toast.error(message, {
                position: "top-right",
            });
        }

        return Promise.reject(error);
    }
);

export default api;