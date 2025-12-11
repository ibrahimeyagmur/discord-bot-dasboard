import { createContext, useState, useCallback, type ReactNode } from "react";
import type { Server, ServerDetails } from "@/lib/types";
import { serversApi } from "@/lib/api";

interface ServerContextType {
  servers: Server[];
  selectedServer: ServerDetails | null;
  isLoading: boolean;
  error: string | null;
  fetchServers: () => Promise<void>;
  selectServer: (serverId: string) => Promise<void>;
  clearSelectedServer: () => void;
}

export const ServerContext = createContext<ServerContextType | undefined>(
  undefined
);

interface ServerProviderProps {
  children: ReactNode;
}

export function ServerProvider({ children }: ServerProviderProps) {
  const [servers, setServers] = useState<Server[]>([]);
  const [selectedServer, setSelectedServer] = useState<ServerDetails | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchServers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await serversApi.getServers();
      if (response.success && response.data) {
        setServers(response.data);
      } else {
        setError(response.error || "Sunucular yüklenirken bir hata oluştu.");
      }
    } catch (err) {
      console.error("Failed to fetch servers:", err);
      setError("Sunucular yüklenirken bir hata oluştu.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectServer = useCallback(async (serverId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await serversApi.getServerDetails(serverId);
      if (response.success && response.data) {
        setSelectedServer(response.data);
      } else {
        setError(response.error || "Sunucu bulunamadı.");
      }
    } catch (err) {
      console.error("Failed to fetch server details:", err);
      setError("Sunucu detayları yüklenirken bir hata oluştu.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSelectedServer = useCallback(() => {
    setSelectedServer(null);
  }, []);

  const value: ServerContextType = {
    servers,
    selectedServer,
    isLoading,
    error,
    fetchServers,
    selectServer,
    clearSelectedServer,
  };

  return (
    <ServerContext.Provider value={value}>{children}</ServerContext.Provider>
  );
}
