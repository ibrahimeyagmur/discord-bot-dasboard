const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Generic fetch wrapper
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string; message?: string }> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return {
      success: false,
      error: "Network error",
      message: "Sunucuya bağlanılamadı.",
    };
  }
}

// Auth API
export const authApi = {
  // Get current user
  getMe: () => fetchApi<import("./types").User | null>("/auth/me"),

  // Logout
  logout: () => fetchApi<void>("/auth/logout", { method: "POST" }),

  // Discord login URL
  getLoginUrl: () => `${API_URL}/auth/discord`,
};

// Servers API
export const serversApi = {
  // Get user's servers
  getServers: () => fetchApi<import("./types").Server[]>("/servers"),

  // Get server details
  getServerDetails: (serverId: string) =>
    fetchApi<import("./types").ServerDetails>(`/servers/${serverId}`),
};

// Systems API
export const systemsApi = {
  // Get all systems for a server
  getSystems: (serverId: string) =>
    fetchApi<import("./types").ServerSystems>(`/systems/${serverId}`),

  // Update all systems
  updateSystems: (serverId: string, systems: import("./types").ServerSystems) =>
    fetchApi<void>(`/systems/${serverId}`, {
      method: "PUT",
      body: JSON.stringify(systems),
    }),

  // Update Welcome/Goodbye System
  updateWelcomeGoodbye: (
    serverId: string,
    data: import("./types").WelcomeGoodbyeSystem
  ) =>
    fetchApi<void>(`/systems/${serverId}/welcome-goodbye`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Update Auto Role System
  updateAutoRole: (serverId: string, data: import("./types").AutoRoleSystem) =>
    fetchApi<void>(`/systems/${serverId}/auto-role`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Update Auto Reply System
  updateAutoReply: (
    serverId: string,
    data: import("./types").AutoReplySystem
  ) =>
    fetchApi<void>(`/systems/${serverId}/auto-reply`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Update Greeting System (SA-AS)
  updateGreeting: (serverId: string, data: import("./types").GreetingSystem) =>
    fetchApi<void>(`/systems/${serverId}/greeting`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

export { API_URL };
