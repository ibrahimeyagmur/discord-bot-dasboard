import { useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Setting2,
  People,
  UserTick,
  MessageText1,
  Messages1,
  TickCircle,
  CloseCircle,
  Add,
  Trash,
  CloseSquare,
} from "iconsax-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Switch } from "@/components/ui/Switch";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { useServerDetails } from "@/hooks/useServers";
import { useToast } from "@/hooks/useToast";
import { getInitials } from "@/lib/utils";
import { systemsApi } from "@/lib/api";
import type { ServerSystems } from "@/lib/types";

type SystemTab = "welcome" | "autorole" | "autoreply" | "greeting";

const systemTabs = [
  {
    id: "welcome" as SystemTab,
    label: "Hoşgeldin & Veda",
    icon: <People size={20} />,
    color: "text-green-400",
  },
  {
    id: "autorole" as SystemTab,
    label: "Oto Rol",
    icon: <UserTick size={20} />,
    color: "text-blue-400",
  },
  {
    id: "autoreply" as SystemTab,
    label: "Oto Cevap",
    icon: <MessageText1 size={20} />,
    color: "text-purple-400",
  },
  {
    id: "greeting" as SystemTab,
    label: "SA-AS",
    icon: <Messages1 size={20} />,
    color: "text-orange-400",
  },
];

const AUTO_REPLY_LIMIT = 50;

// Discord mesaj önizleme komponenti
function DiscordMessagePreview({
  message,
  username = "Kullanıcı",
  isEmbed = false,
  embedColor = "#5865F2",
}: {
  message: string;
  username?: string;
  isEmbed?: boolean;
  embedColor?: string;
}) {
  const formattedMessage = message
    .replace(/\{\{user\}\}/g, `@${username}`)
    .replace(/\{user\}/g, `@${username}`)
    .replace(/\{\{server\}\}/g, "Sunucu Adı")
    .replace(/\{server\}/g, "Sunucu Adı");

  if (!message.trim()) {
    return (
      <div className="bg-[#313338] rounded-lg p-4 text-slate-500 text-sm">
        Mesaj önizlemesi burada görünecek...
      </div>
    );
  }

  return (
    <div className="bg-[#313338] rounded-lg p-4">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-[#5865F2] flex items-center justify-center flex-shrink-0">
          <span className="text-white text-sm font-bold">B</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-white">IDev Bot</span>
            <span className="text-[10px] bg-[#5865F2] text-white px-1 py-0.5 rounded">
              BOT
            </span>
            <span className="text-xs text-slate-500">
              Bugün{" "}
              {new Date().toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          {isEmbed ? (
            <div className="flex">
              <div
                className="w-1 rounded-full mr-3"
                style={{ backgroundColor: embedColor }}
              />
              <div className="bg-[#2b2d31] rounded p-3 flex-1">
                <p className="text-slate-200 text-sm whitespace-pre-wrap">
                  {formattedMessage}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-slate-200 text-sm whitespace-pre-wrap">
              {formattedMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Etiket input komponenti
function TagInput({
  tags,
  onChange,
  placeholder = "Yazın ve Enter veya virgül ile ekleyin...",
}: {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}) {
  const [inputValue, setInputValue] = useState("");

  const addTag = useCallback(
    (value: string) => {
      const trimmed = value.trim().toLowerCase();
      if (trimmed && !tags.includes(trimmed)) {
        onChange([...tags, trimmed]);
      }
      setInputValue("");
    },
    [tags, onChange]
  );

  const removeTag = (index: number) => {
    const newTags = [...tags];
    newTags.splice(index, 1);
    onChange(newTags);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "," || e.key === " ") {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.includes(",") || value.includes(" ")) {
      const parts = value.split(/[,\s]+/);
      parts.forEach((part) => {
        if (part.trim()) addTag(part);
      });
    } else {
      setInputValue(value);
    }
  };

  return (
    <div className="bg-black border border-neutral-800 rounded-lg p-2 focus-within:border-primary-500/50 transition-colors">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-2 py-1 bg-neutral-800 text-slate-200 text-sm rounded"
          >
            {tag}
            <button
              onClick={() => removeTag(index)}
              className="text-slate-400 hover:text-red-400 transition-colors"
            >
              <CloseSquare size={14} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[120px] bg-transparent text-slate-200 text-sm outline-none placeholder:text-slate-600"
        />
      </div>
    </div>
  );
}

export function ServerDetailPage() {
  const { serverId } = useParams<{ serverId: string }>();
  const { serverDetails, isLoading, refetch } = useServerDetails(
    serverId || ""
  );
  const [activeTab, setActiveTab] = useState<SystemTab>("welcome");
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  // Local state for editing
  const [localSystems, setLocalSystems] = useState<ServerSystems | null>(null);

  // Initialize local state when server details load
  if (serverDetails && !localSystems) {
    setLocalSystems(serverDetails.systems);
  }

  if (isLoading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" text="Sunucu bilgileri yükleniyor..." />
      </div>
    );
  }

  if (!serverDetails || !localSystems) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-400">Sunucu bulunamadı.</p>
      </div>
    );
  }

  const handleSave = async () => {
    if (!serverId || !localSystems) return;
    setSaving(true);
    try {
      const response = await systemsApi.updateSystems(serverId, localSystems);
      if (response.success) {
        toast.success("Ayarlar başarıyla kaydedildi!");
        refetch();
      } else {
        toast.error(response.error || "Ayarlar kaydedilirken bir hata oluştu.");
      }
    } catch {
      toast.error("Ayarlar kaydedilirken bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const channelOptions = serverDetails.channels
    .filter((c) => c.type === "text")
    .map((c) => ({ value: c.id, label: `#${c.name}` }));

  const roleOptions = serverDetails.roles
    .filter((r) => r.name !== "Bot" && r.name !== "Admin")
    .map((r) => ({ value: r.id, label: r.name }));

  const renderWelcomeTab = () => (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div className="bg-black border border-neutral-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">
              Hoşgeldin Mesajı
            </h3>
            <p className="text-sm text-slate-500">
              Yeni üyeler katıldığında gönderilecek mesaj
            </p>
          </div>
          <Switch
            checked={localSystems.welcomeGoodbye.welcomeEnabled}
            onChange={(checked) =>
              setLocalSystems({
                ...localSystems,
                welcomeGoodbye: {
                  ...localSystems.welcomeGoodbye,
                  welcomeEnabled: checked,
                },
              })
            }
          />
        </div>
        {localSystems.welcomeGoodbye.welcomeEnabled && (
          <div className="space-y-4">
            <Select
              label="Kanal"
              options={channelOptions}
              value={localSystems.welcomeGoodbye.welcomeChannelId || ""}
              onChange={(e) =>
                setLocalSystems({
                  ...localSystems,
                  welcomeGoodbye: {
                    ...localSystems.welcomeGoodbye,
                    welcomeChannelId: e.target.value,
                  },
                })
              }
            />
            <Textarea
              label="Mesaj İçeriği"
              placeholder="Hoşgeldin {{user}}! Sunucumuza hoş geldin."
              value={localSystems.welcomeGoodbye.welcomeMessage}
              onChange={(e) =>
                setLocalSystems({
                  ...localSystems,
                  welcomeGoodbye: {
                    ...localSystems.welcomeGoodbye,
                    welcomeMessage: e.target.value,
                  },
                })
              }
              rows={3}
            />
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2 py-1 bg-neutral-900 text-slate-400 rounded">
                {"{{user}}"} - Kullanıcı etiketi
              </span>
              <span className="px-2 py-1 bg-neutral-900 text-slate-400 rounded">
                {"{{server}}"} - Sunucu adı
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Önizleme
              </label>
              <DiscordMessagePreview
                message={localSystems.welcomeGoodbye.welcomeMessage}
                embedColor="#57F287"
              />
            </div>
          </div>
        )}
      </div>

      {/* Goodbye Message */}
      <div className="bg-black border border-neutral-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">
              Veda Mesajı
            </h3>
            <p className="text-sm text-slate-500">
              Üyeler ayrıldığında gönderilecek mesaj
            </p>
          </div>
          <Switch
            checked={localSystems.welcomeGoodbye.goodbyeEnabled}
            onChange={(checked) =>
              setLocalSystems({
                ...localSystems,
                welcomeGoodbye: {
                  ...localSystems.welcomeGoodbye,
                  goodbyeEnabled: checked,
                },
              })
            }
          />
        </div>
        {localSystems.welcomeGoodbye.goodbyeEnabled && (
          <div className="space-y-4">
            <Select
              label="Kanal"
              options={channelOptions}
              value={localSystems.welcomeGoodbye.goodbyeChannelId || ""}
              onChange={(e) =>
                setLocalSystems({
                  ...localSystems,
                  welcomeGoodbye: {
                    ...localSystems.welcomeGoodbye,
                    goodbyeChannelId: e.target.value,
                  },
                })
              }
            />
            <Textarea
              label="Mesaj İçeriği"
              placeholder="{{user}} sunucudan ayrıldı. Görüşmek üzere!"
              value={localSystems.welcomeGoodbye.goodbyeMessage}
              onChange={(e) =>
                setLocalSystems({
                  ...localSystems,
                  welcomeGoodbye: {
                    ...localSystems.welcomeGoodbye,
                    goodbyeMessage: e.target.value,
                  },
                })
              }
              rows={3}
            />
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2 py-1 bg-neutral-900 text-slate-400 rounded">
                {"{{user}}"} - Kullanıcı adı
              </span>
              <span className="px-2 py-1 bg-neutral-900 text-slate-400 rounded">
                {"{{server}}"} - Sunucu adı
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Önizleme
              </label>
              <DiscordMessagePreview
                message={localSystems.welcomeGoodbye.goodbyeMessage}
                embedColor="#ED4245"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderAutoRoleTab = () => {
    const userRoles = localSystems.autoRole.roles.filter(
      (r) => r.targetType !== "bot"
    );
    const botRoles = localSystems.autoRole.roles.filter(
      (r) => r.targetType === "bot"
    );

    const addRole = (roleId: string, targetType: "user" | "bot") => {
      const role = serverDetails.roles.find((r) => r.id === roleId);
      if (role) {
        setLocalSystems({
          ...localSystems,
          autoRole: {
            ...localSystems.autoRole,
            roles: [
              ...localSystems.autoRole.roles,
              {
                roleId: role.id,
                roleName: role.name,
                roleColor: role.color,
                targetType,
              },
            ],
          },
        });
      }
    };

    const removeRole = (roleId: string) => {
      setLocalSystems({
        ...localSystems,
        autoRole: {
          ...localSystems.autoRole,
          roles: localSystems.autoRole.roles.filter((r) => r.roleId !== roleId),
        },
      });
    };

    return (
      <div className="bg-black border border-neutral-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">
              Oto Rol Sistemi
            </h3>
            <p className="text-sm text-slate-500">
              Sunucuya katılanlara otomatik rol ver
            </p>
          </div>
          <Switch
            checked={localSystems.autoRole.enabled}
            onChange={(checked) =>
              setLocalSystems({
                ...localSystems,
                autoRole: { ...localSystems.autoRole, enabled: checked },
              })
            }
          />
        </div>
        {localSystems.autoRole.enabled && (
          <div className="space-y-6">
            {/* Normal Kullanıcılar */}
            <div>
              <h4 className="text-sm font-medium text-slate-300 mb-3">
                Kullanıcılar İçin
              </h4>
              <div className="space-y-2 mb-3">
                {userRoles.map((role) => (
                  <div
                    key={role.roleId}
                    className="flex items-center gap-3 p-3 bg-neutral-900 rounded-lg"
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: role.roleColor }}
                    />
                    <span className="text-slate-200 flex-1">
                      {role.roleName}
                    </span>
                    <button
                      onClick={() => removeRole(role.roleId)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <Select
                options={roleOptions.filter(
                  (r) =>
                    !localSystems.autoRole.roles.find(
                      (ar) => ar.roleId === r.value
                    )
                )}
                value=""
                onChange={(e) => addRole(e.target.value, "user")}
                placeholder="Rol seç..."
              />
            </div>

            {/* Botlar */}
            <div>
              <h4 className="text-sm font-medium text-slate-300 mb-3">
                Botlar İçin
              </h4>
              <div className="space-y-2 mb-3">
                {botRoles.map((role) => (
                  <div
                    key={role.roleId}
                    className="flex items-center gap-3 p-3 bg-neutral-900 rounded-lg"
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: role.roleColor }}
                    />
                    <span className="text-slate-200 flex-1">
                      {role.roleName}
                    </span>
                    <button
                      onClick={() => removeRole(role.roleId)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <Select
                options={roleOptions.filter(
                  (r) =>
                    !localSystems.autoRole.roles.find(
                      (ar) => ar.roleId === r.value
                    )
                )}
                value=""
                onChange={(e) => addRole(e.target.value, "bot")}
                placeholder="Rol seç..."
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderAutoReplyTab = () => (
    <div className="bg-black border border-neutral-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            Oto Cevap Sistemi
          </h3>
          <p className="text-sm text-slate-500">
            Belirli kelimelere otomatik yanıt ver (
            {localSystems.autoReply.replies.length}/{AUTO_REPLY_LIMIT})
          </p>
        </div>
        <Switch
          checked={localSystems.autoReply.enabled}
          onChange={(checked) =>
            setLocalSystems({
              ...localSystems,
              autoReply: { ...localSystems.autoReply, enabled: checked },
            })
          }
        />
      </div>
      {localSystems.autoReply.enabled && (
        <div className="space-y-4">
          <div className="space-y-3">
            {localSystems.autoReply.replies.map((reply, index) => (
              <div
                key={reply.id}
                className="p-4 bg-neutral-900 rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">
                    Kural {index + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={reply.enabled}
                      onChange={(checked) => {
                        const newReplies = [...localSystems.autoReply.replies];
                        newReplies[index] = { ...reply, enabled: checked };
                        setLocalSystems({
                          ...localSystems,
                          autoReply: {
                            ...localSystems.autoReply,
                            replies: newReplies,
                          },
                        });
                      }}
                    />
                    <button
                      onClick={() => {
                        const newReplies = [...localSystems.autoReply.replies];
                        newReplies.splice(index, 1);
                        setLocalSystems({
                          ...localSystems,
                          autoReply: {
                            ...localSystems.autoReply,
                            replies: newReplies,
                          },
                        });
                      }}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </div>
                <Input
                  label="Tetikleyici"
                  placeholder="Mesajda aranacak kelime..."
                  value={reply.trigger}
                  onChange={(e) => {
                    const newReplies = [...localSystems.autoReply.replies];
                    newReplies[index] = { ...reply, trigger: e.target.value };
                    setLocalSystems({
                      ...localSystems,
                      autoReply: {
                        ...localSystems.autoReply,
                        replies: newReplies,
                      },
                    });
                  }}
                />
                <Textarea
                  label="Yanıt"
                  placeholder="Gönderilecek yanıt..."
                  value={reply.response}
                  onChange={(e) => {
                    const newReplies = [...localSystems.autoReply.replies];
                    newReplies[index] = { ...reply, response: e.target.value };
                    setLocalSystems({
                      ...localSystems,
                      autoReply: {
                        ...localSystems.autoReply,
                        replies: newReplies,
                      },
                    });
                  }}
                  rows={2}
                />
              </div>
            ))}
          </div>
          {localSystems.autoReply.replies.length < AUTO_REPLY_LIMIT && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Add size={18} />}
              onClick={() => {
                setLocalSystems({
                  ...localSystems,
                  autoReply: {
                    ...localSystems.autoReply,
                    replies: [
                      ...localSystems.autoReply.replies,
                      {
                        id: `ar${Date.now()}`,
                        trigger: "",
                        response: "",
                        matchType: "contains",
                        enabled: true,
                      },
                    ],
                  },
                });
              }}
            >
              Yeni Kural Ekle
            </Button>
          )}
          {localSystems.autoReply.replies.length >= AUTO_REPLY_LIMIT && (
            <p className="text-sm text-amber-400">
              Maksimum kural limitine ulaştınız ({AUTO_REPLY_LIMIT})
            </p>
          )}
        </div>
      )}
    </div>
  );

  const renderGreetingTab = () => (
    <div className="bg-black border border-neutral-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            SA-AS Sistemi
          </h3>
          <p className="text-sm text-slate-500">
            Selamlaşmalara otomatik yanıt ver
          </p>
        </div>
        <Switch
          checked={localSystems.greeting.enabled}
          onChange={(checked) =>
            setLocalSystems({
              ...localSystems,
              greeting: { ...localSystems.greeting, enabled: checked },
            })
          }
        />
      </div>
      {localSystems.greeting.enabled && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Tetikleyici Kelimeler (SA)
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Yazıp boşluk veya virgül ile etiket ekleyin
            </p>
            <TagInput
              tags={localSystems.greeting.triggers}
              onChange={(triggers) =>
                setLocalSystems({
                  ...localSystems,
                  greeting: { ...localSystems.greeting, triggers },
                })
              }
              placeholder="sa, selam, merhaba..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Yanıt (AS)
            </label>
            <p className="text-xs text-slate-500 mb-2">
              Tetikleyicilere verilecek sabit yanıt
            </p>
            <Input
              placeholder="Aleyküm selam! 👋"
              value={localSystems.greeting.responses[0] || ""}
              onChange={(e) =>
                setLocalSystems({
                  ...localSystems,
                  greeting: {
                    ...localSystems.greeting,
                    responses: e.target.value ? [e.target.value] : [],
                  },
                })
              }
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <PageHeader
        title={serverDetails.name}
        description="Sunucu sistemlerini yapılandır."
        icon={<Setting2 size={24} />}
        breadcrumbs={[
          { label: "Genel Bakış", href: "/dashboard" },
          { label: serverDetails.name },
        ]}
      />

      {/* Server Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="bg-black border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-neutral-900 flex items-center justify-center overflow-hidden">
              {serverDetails.iconUrl ? (
                <img
                  src={serverDetails.iconUrl}
                  alt={serverDetails.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xl font-bold text-slate-400">
                  {getInitials(serverDetails.name)}
                </span>
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-100">
                {serverDetails.name}
              </h2>
              <p className="text-sm text-slate-400">
                {serverDetails.memberCount.toLocaleString("tr-TR")} üye
              </p>
            </div>
            <div className="flex items-center gap-2">
              {serverDetails.botStatus === "active" ? (
                <span className="flex items-center gap-1 text-green-400 text-sm">
                  <TickCircle size={16} /> Aktif
                </span>
              ) : (
                <span className="flex items-center gap-1 text-red-400 text-sm">
                  <CloseCircle size={16} /> Pasif
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* System Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {systemTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? "bg-primary-500/20 text-primary-400 border border-primary-500/30"
                : "bg-black text-slate-400 border border-neutral-800 hover:border-neutral-700 hover:text-slate-300"
            }`}
          >
            <span className={activeTab === tab.id ? tab.color : ""}>
              {tab.icon}
            </span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === "welcome" && renderWelcomeTab()}
        {activeTab === "autorole" && renderAutoRoleTab()}
        {activeTab === "autoreply" && renderAutoReplyTab()}
        {activeTab === "greeting" && renderGreetingTab()}
      </motion.div>

      {/* Save Button */}
      <div className="mt-6 flex justify-end">
        <Button variant="primary" onClick={handleSave} isLoading={saving}>
          Değişiklikleri Kaydet
        </Button>
      </div>
    </div>
  );
}
