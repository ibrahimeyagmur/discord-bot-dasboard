const express = require("express");
const { isAuthenticated, hasGuildPermission } = require("../middleware/auth");
const { client } = require("../config/discord");
const { database, getDefaultSystems } = require("../config/database");

const router = express.Router();

router.get("/", isAuthenticated, async (req, res) => {
  try {
    const userGuilds = req.user.guilds || [];
    const botGuilds = client.guilds.cache;

    const servers = userGuilds
      .filter((guild) => {
        const permissions = BigInt(guild.permissions);
        const ADMINISTRATOR = BigInt(0x8);
        const MANAGE_GUILD = BigInt(0x20);
        const hasPermission =
          (permissions & ADMINISTRATOR) === ADMINISTRATOR ||
          (permissions & MANAGE_GUILD) === MANAGE_GUILD;
        return hasPermission;
      })
      .map((guild) => {
        const botGuild = botGuilds.get(guild.id);
        const isBotPresent = !!botGuild;

        return {
          id: guild.id,
          name: guild.name,
          iconUrl: guild.icon
            ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png`
            : null,
          memberCount: botGuild?.memberCount || 0,
          botStatus: isBotPresent ? "active" : "inactive",
          ownerId: guild.owner ? req.user.id : "",
          createdAt: new Date().toISOString(),
          features: guild.features || [],
          isAdmin: true,
          isBotPresent,
        };
      });

    res.json({
      success: true,
      data: servers,
    });
  } catch (error) {
    console.error("Error fetching servers:", error);
    res.status(500).json({
      success: false,
      error: "Sunucular yüklenirken bir hata oluştu.",
    });
  }
});

router.get(
  "/:serverId",
  isAuthenticated,
  hasGuildPermission,
  async (req, res) => {
    try {
      const { serverId } = req.params;
      const botGuild = client.guilds.cache.get(serverId);

      if (!botGuild) {
        return res.status(404).json({
          success: false,
          error: "Bot bu sunucuda değil.",
        });
      }

      const channels = botGuild.channels.cache
        .filter((c) =>
          ["GUILD_TEXT", 0, "GUILD_VOICE", 2, "GUILD_CATEGORY", 4].includes(
            c.type
          )
        )
        .map((c) => ({
          id: c.id,
          name: c.name,
          type: c.type === 0 ? "text" : c.type === 2 ? "voice" : "category",
        }));

      const roles = botGuild.roles.cache
        .filter((r) => !r.managed && r.name !== "@everyone")
        .sort((a, b) => b.position - a.position)
        .map((r) => ({
          id: r.id,
          name: r.name,
          color: r.hexColor,
          position: r.position,
        }));

      const systems = database.getServerSystems(serverId);

      const serverDetails = {
        id: botGuild.id,
        name: botGuild.name,
        iconUrl: botGuild.iconURL({ dynamic: true }),
        memberCount: botGuild.memberCount,
        botStatus: "active",
        ownerId: botGuild.ownerId,
        createdAt: botGuild.createdAt.toISOString(),
        features: botGuild.features,
        isAdmin: true,
        channels,
        roles,
        systems,
        welcomeMessage: {
          enabled: systems.welcomeGoodbye.welcomeEnabled,
          channelId: systems.welcomeGoodbye.welcomeChannelId,
          message: systems.welcomeGoodbye.welcomeMessage,
        },
        autoRoles: systems.autoRole.roles.map((r, i) => ({
          id: `ar${i}`,
          roleId: r.roleId,
          roleName: r.roleName,
          enabled: true,
          condition: "on_join",
        })),
        moderation: {
          profanityFilter: false,
          linkFilter: false,
          spamFilter: false,
          capsFilter: false,
          warningThreshold: 3,
          muteOnWarning: false,
          banOnExceed: false,
        },
      };

      res.json({
        success: true,
        data: serverDetails,
      });
    } catch (error) {
      console.error("Error fetching server details:", error);
      res.status(500).json({
        success: false,
        error: "Sunucu detayları yüklenirken bir hata oluştu.",
      });
    }
  }
);

module.exports = router;
