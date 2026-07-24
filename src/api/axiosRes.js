import axios from "axios";

const apiRes = axios.create({
    // baseURL: "http://localhost:8191",
    baseURL: "https://api.coinswitchpay.in",
    headers: {
        "Content-Type": "application/json",
    },
});

// ✅ Request Interceptor
apiRes.interceptors.request.use(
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
apiRes.interceptors.response.use(
    (response) => {
        const res = response.data;
        const method = response.config.method.toUpperCase();

        if (res?.error === false && res?.message && method !== "GET") {

        }

        if (res?.error === true) {
            return Promise.reject(res);
        }

        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.clear();
            sessionStorage.clear();
            setTimeout(() => {
                window.location.href = "/login";
            }, 1500);
        }

        return Promise.reject(error);
    }
);

export default apiRes;