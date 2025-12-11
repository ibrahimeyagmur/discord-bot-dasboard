import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home2,
  People,
  UserTick,
  MessageText1,
  Messages1,
  Add,
} from "iconsax-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import { useServers } from "@/hooks/useServers";
import { getInitials } from "@/lib/utils";
import { BOT_INVITE_URL } from "@/lib/constants";

const systemFeatures = [
  {
    id: "welcome",
    icon: <People size={24} />,
    title: "Hoşgeldin & Veda",
    description: "Yeni üyeleri karşıla, ayrılanlara veda et",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    id: "autorole",
    icon: <UserTick size={24} />,
    title: "Oto Rol Sistemi",
    description: "Katılanlara otomatik rol ver",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    id: "autoreply",
    icon: <MessageText1 size={24} />,
    title: "Oto Cevap Sistemi",
    description: "Belirli kelimelere otomatik yanıt",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    id: "greeting",
    icon: <Messages1 size={24} />,
    title: "SA-AS Sistemi",
    description: "Selamlaşmalara otomatik cevap",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
];

export function OverviewPage() {
  const { servers, isLoading, fetchServers } = useServers();

  useEffect(() => {
    fetchServers();
  }, [fetchServers]);

  // Bot olan sunucuları üste, olmayanları alta sırala
  const sortedServers = [...servers].sort((a, b) => {
    const aHasBot = a.botStatus === "active" || a.isBotPresent;
    const bHasBot = b.botStatus === "active" || b.isBotPresent;
    if (aHasBot && !bHasBot) return -1;
    if (!aHasBot && bHasBot) return 1;
    return 0;
  });

  const handleAddBot = () => {
    window.open(BOT_INVITE_URL, "_blank");
  };

  if (isLoading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" text="Yükleniyor..." />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Genel Bakış"
        description="Sunucularını seç ve sistemleri yapılandır."
        icon={<Home2 size={24} />}
      />

      {/* Welcome Banner */}
      {servers.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-primary-500/10 to-secondary-500/10 border-primary-500/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-slate-100 mb-2">
                Hoş Geldin! 👋
              </h2>
              <p className="text-slate-400 mb-6 max-w-md mx-auto">
                Başlamak için botu bir sunucuya ekle ve sistemleri
                yapılandırmaya başla.
              </p>
              <Button
                variant="primary"
                onClick={handleAddBot}
                leftIcon={<Add size={20} />}
              >
                Botu Sunucuya Ekle
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-primary-500/5 to-transparent border-neutral-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-100 mb-1">
                    {servers.length} Sunucu Bağlı
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Bir sunucu seçerek sistemleri yapılandırabilirsin.
                  </p>
                </div>
                <Button variant="ghost" onClick={handleAddBot} size="sm">
                  Yeni Sunucu Ekle
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Servers Grid */}
      {servers.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">
            Sunucularım
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedServers.map((server, index) => (
              <motion.div
                key={server.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:border-primary-500/50 transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-neutral-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {server.iconUrl ? (
                          <img
                            src={server.iconUrl}
                            alt={server.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-lg font-bold text-slate-400">
                            {getInitials(server.name)}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-slate-100 truncate">
                          {server.name}
                        </h4>
                        {(server.botStatus === "active" ||
                          server.isBotPresent) && (
                          <p className="text-sm text-slate-500">
                            {server.memberCount.toLocaleString("tr-TR")} üye
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-neutral-800">
                      {server.botStatus === "active" || server.isBotPresent ? (
                        <Link to={`/dashboard/servers/${server.id}`}>
                          <Button variant="primary" fullWidth size="sm">
                            Yönet
                          </Button>
                        </Link>
                      ) : (
                        <Button
                          variant="secondary"
                          fullWidth
                          size="sm"
                          onClick={() =>
                            window.open(
                              `${BOT_INVITE_URL}&guild_id=${server.id}`,
                              "_blank"
                            )
                          }
                        >
                          <Add size={16} />
                          Botu Ekle
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Systems Overview */}
      <div>
        <h3 className="text-lg font-semibold text-slate-100 mb-4">
          Kullanılabilir Sistemler
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {systemFeatures.map((system, index) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card className="hover:border-neutral-700 transition-all">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl ${system.bgColor} flex items-center justify-center ${system.color}`}
                    >
                      {system.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-100 mb-1">
                        {system.title}
                      </h4>
                      <p className="text-sm text-slate-400">
                        {system.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        {servers.length > 0 && (
          <p className="text-center text-slate-500 text-sm mt-6">
            Sistemleri yapılandırmak için yukarıdan bir sunucu seç.
          </p>
        )}
      </div>
    </div>
  );
}
