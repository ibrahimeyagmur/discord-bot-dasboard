export interface User {
  id: string;
  username: string;
  discriminator: string;
  avatarUrl: string;
  email?: string;
  createdAt: string;
}

export interface Server {
  id: string;
  name: string;
  iconUrl: string | null;
  memberCount: number;
  botStatus: "active" | "inactive" | "error";
  ownerId: string;
  createdAt: string;
  features: string[];
  isAdmin: boolean;
  isBotPresent?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  type: "text" | "voice" | "category";
}

export interface Role {
  id: string;
  name: string;
  color: string;
  position: number;
}

export interface AutoRole {
  id: string;
  roleId: string;
  roleName: string;
  enabled: boolean;
  condition: "on_join" | "on_verify" | "after_time";
  delayMinutes?: number;
}

export interface ModerationSettings {
  profanityFilter: boolean;
  linkFilter: boolean;
  spamFilter: boolean;
  capsFilter: boolean;
  warningThreshold: number;
  muteOnWarning: boolean;
  banOnExceed: boolean;
}

export interface WelcomeGoodbyeSystem {
  welcomeEnabled: boolean;
  welcomeChannelId: string | null;
  welcomeMessage: string;
  welcomeEmbed?: boolean;
  goodbyeEnabled: boolean;
  goodbyeChannelId: string | null;
  goodbyeMessage: string;
  goodbyeEmbed?: boolean;
}

export interface AutoRoleSystem {
  enabled: boolean;
  roles: {
    roleId: string;
    roleName: string;
    roleColor: string;
    targetType?: "user" | "bot";
  }[];
}

export interface AutoReplySystem {
  enabled: boolean;
  replies: {
    id: string;
    trigger: string;
    response: string;
    matchType: "exact" | "contains" | "startsWith";
    enabled: boolean;
  }[];
}

export interface GreetingSystem {
  enabled: boolean;
  triggers: string[];
  responses: string[];
}

export interface ServerSystems {
  welcomeGoodbye: WelcomeGoodbyeSystem;
  autoRole: AutoRoleSystem;
  autoReply: AutoReplySystem;
  greeting: GreetingSystem;
}

export interface ServerDetails extends Server {
  welcomeMessage: {
    enabled: boolean;
    channelId: string | null;
    message: string;
  };
  autoRoles: AutoRole[];
  moderation: ModerationSettings;
  channels: Channel[];
  roles: Role[];
  systems: ServerSystems;
}

export interface ContactForm {
  fullName: string;
  email: string;
  discordUsername?: string;
  message: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ToastType = "success" | "error" | "loading" | "info";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
