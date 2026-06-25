import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    console.log("URL:", config.baseURL + config.url);
    console.log("Method:", config.method);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;

});

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const original = error.config;
        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;
            try {
                const refreshToken = localStorage.getItem("refreshToken");
                const { data } = await axios.post(
                    "http://localhost:8080/api/auth/refresh",
                    { refreshToken }
                );
                localStorage.setItem("accessToken", data.accessToken);
                original.headers.Authorization = `Bearer ${data.accessToken}`;
                return api(original);
            } catch {
                localStorage.clear();
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

export default api;
