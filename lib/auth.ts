import { storage } from "./storage";

export type LoginRequest = {
    userNameOrEmail: string;
    password: string;
};

export type LoginResponse = {
    access_token: string;
    token_type: string;
    expires_in: number;
    expires_at_utc: string;
};

export const auth = {
    login: async (baseUrl: string, credentials: LoginRequest): Promise<LoginResponse> => {
        // Call local proxy instead of direct external URL
        const response = await fetch("/api/proxy/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            // Pass the target baseUrl to the proxy
            body: JSON.stringify({
                targetUrl: baseUrl,
                ...credentials
            }),
        });

        if (!response.ok) {
            try {
                const errorData = await response.json();
                throw new Error(errorData.message || errorData.error || "Login failed");
            } catch (e) {
                // Return the raw status text if JSON parse fails
                throw new Error(`Login failed with status: ${response.status}`);
            }
        }

        const data: LoginResponse = await response.json();
        return data;
    },

    logout: async () => {
        const token = storage.getToken();
        const baseUrl = storage.getApiBaseUrl();

        if (token && baseUrl) {
            try {
                await fetch("/api/proxy/auth/logout", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        targetUrl: baseUrl
                    })
                });
            } catch (error) {
                console.error("Logout API call failed", error);
            }
        }


        storage.removeToken();
        storage.removeApiBaseUrl();

        // Redirect to login
        if (typeof window !== "undefined") {
            window.location.href = "/login";
        }
    },

    isAuthenticated: () => {
        const token = storage.getToken();
        // Basic check: token exists. 
        // In a real app we might check expiration here or via an interceptor
        return !!token;
    }
};
