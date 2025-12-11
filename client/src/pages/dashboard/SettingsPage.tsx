import { motion } from "framer-motion";
import { Setting2, InfoCircle } from "iconsax-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";
import { useAuth } from "@/hooks/useAuth";

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <div>
      <PageHeader
        title="Ayarlar"
        description="Hesap ayarlarınızı görüntüleyin."
        icon={<Setting2 size={24} />}
      />

      <div className="space-y-6">
        {/* Profil Bilgileri */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-100 mb-6">
                Profil Bilgileri
              </h3>
              <div className="flex items-center gap-6 mb-6">
                {user && (
                  <>
                    <img
                      src={user.avatarUrl}
                      alt={user.username}
                      className="w-20 h-20 rounded-full ring-4 ring-neutral-800"
                    />
                    <div>
                      <p className="text-xl font-semibold text-slate-100">
                        {user.username}
                      </p>
                      <p className="text-slate-400">
                        {user.email || "E-posta belirtilmedi"}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Discord ile bağlı
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-neutral-800/50 rounded-xl">
                  <label className="block text-sm text-slate-400 mb-1">
                    Görünen Ad
                  </label>
                  <p className="text-slate-200 font-medium">{user?.username}</p>
                </div>
                <div className="p-4 bg-neutral-800/50 rounded-xl">
                  <label className="block text-sm text-slate-400 mb-1">
                    E-posta
                  </label>
                  <p className="text-slate-200 font-medium">
                    {user?.email || "-"}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-4 flex items-center gap-1">
                <InfoCircle size={14} />
                Profil bilgileri Discord hesabınızdan alınmaktadır ve
                değiştirilemez.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bildirim Ayarları - Geliştirme Aşamasında */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="opacity-60">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-100">
                  Bildirimler
                </h3>
                <span className="px-3 py-1 text-xs font-medium bg-yellow-500/20 text-yellow-400 rounded-full">
                  Geliştirme Aşamasında
                </span>
              </div>
              <p className="text-slate-400 text-sm">
                Bildirim ayarları yakında kullanıma sunulacak. E-posta ve
                Discord bildirimleri için ayarları buradan yapabileceksiniz.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
