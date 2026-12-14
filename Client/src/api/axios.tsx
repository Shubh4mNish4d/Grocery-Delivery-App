import axios from "axios";
import { logoutUser, setAccessToken } from "../store/userSlice";


let getAccessToken: () => string | null = () => null;
let dispatchAction:any;

export const injectStore = (store:any) => {
    getAccessToken = () => store.getState().user.accessToken;

    dispatchAction = store.dispatch;
};

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true
});

api.interceptors.request.use((config) => {

    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});


// Refresh token handling.

let refreshPromise: Promise<string> | null = null;


api.interceptors.response.use(

    response => response,

    async error => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/auth/refresh") &&
            !originalRequest.url?.includes("/auth/login")
        ) {

            originalRequest._retry = true;

            try {

                if (!refreshPromise) {

                    refreshPromise = axios.get(

                        "http://localhost:3000/api/auth/rotate-token",

                        {
                            withCredentials: true
                        }

                    ).then(response => {

                        const newToken = response.data.accessToken;

                        dispatchAction(setAccessToken(newToken));

                        return newToken;

                    }).finally(() => {

                        refreshPromise = null;

                    });

                }

                const newToken = await refreshPromise;

                originalRequest.headers.Authorization =
                    `Bearer ${newToken}`;

                return api(originalRequest);

            } catch (refreshError) {

                dispatchAction(logoutUser());

                return Promise.reject(refreshError);

            }

        }

        return Promise.reject(error);

    }

);



export default api;

