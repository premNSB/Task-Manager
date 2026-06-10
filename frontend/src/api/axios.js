import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use (
    (config) => {

        const storedUser = localStorage.getItem("user");

        if(storedUser) {

            const user = JSON.parse(storedUser);

            config.headers.Authorization = `Bearer ${user.token}`;
        }

        return config;

    }
);

export default api;