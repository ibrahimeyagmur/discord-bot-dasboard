import { useContext, useEffect, useState } from "react";
import { ServerContext } from "@/context/ServerContext";
import { serversApi } from "@/lib/api";
import type { ServerDetails } from "@/lib/types";

export function useServers() {
  const context = useContext(ServerContext);

  if (context === undefined) {
    throw new Error("useServers hook'u ServerProvider içinde kullanılmalıdır");
  }

  return context;
}

// Sunucuları otomatik yükleyen hook
export function useServersWithFetch() {
  const context = useServers();

  useEffect(() => {
    if (context.servers.length === 0 && !context.isLoading) {
      context.fetchServers();
    }
  }, [context]);

  return context;
}

// Sunucu detaylarını getiren hook
export function useServerDetails(serverId: string) {
  const [serverDetails, setServerDetails] = useState<ServerDetails | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  const refetch = () => setRefetchTrigger((prev) => prev + 1);

  useEffect(() => {
    if (!serverId) {
      setIsLoading(false);
      return;
    }

    const fetchDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await serversApi.getServerDetails(serverId);
        if (response.success && response.data) {
          setServerDetails(response.data);
        } else {
          setError(response.error || "Sunucu bulunamadı.");
        }
      } catch {
        setError("Sunucu detayları yüklenirken bir hata oluştu.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [serverId, refetchTrigger]);

  return { serverDetails, isLoading, error, refetch };
}
