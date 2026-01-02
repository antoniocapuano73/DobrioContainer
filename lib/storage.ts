// MVP: Managing token in localStorage
const TOKEN_KEY = "dobrio_access_token";
const API_URL_KEY = "dobrio_api_base_url";

export const storage = {
    getToken: () => {
        if (typeof window !== "undefined") {
            return localStorage.getItem(TOKEN_KEY);
        }
        return null;
    },
    setToken: (token: string) => {
        if (typeof window !== "undefined") {
            localStorage.setItem(TOKEN_KEY, token);
        }
    },
    removeToken: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem(TOKEN_KEY);
        }
    },
    getApiBaseUrl: () => {
        if (typeof window !== "undefined") {
            return localStorage.getItem(API_URL_KEY);
        }
        return null;
    },
    setApiBaseUrl: (url: string) => {
        if (typeof window !== "undefined") {
            localStorage.setItem(API_URL_KEY, url);
        }
    },
    removeApiBaseUrl: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem(API_URL_KEY);
        }
    }
};
