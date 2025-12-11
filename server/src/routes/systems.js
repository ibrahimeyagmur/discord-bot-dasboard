const express = require("express");
const { isAuthenticated, hasGuildPermission } = require("../middleware/auth");
const { database } = require("../config/database");

const router = express.Router();

router.get("/:serverId", isAuthenticated, hasGuildPermission, (req, res) => {
  try {
    const { serverId } = req.params;
    const systems = database.getServerSystems(serverId);

    res.json({
      success: true,
      data: systems,
    });
  } catch (error) {
    console.error("Error fetching systems:", error);
    res.status(500).json({
      success: false,
      error: "Sistemler yüklenirken bir hata oluştu.",
    });
  }
});

router.put(
  "/:serverId/welcome-goodbye",
  isAuthenticated,
  hasGuildPermission,
  (req, res) => {
    try {
      const { serverId } = req.params;
      const data = req.body;

      database.setWelcomeGoodbye(serverId, {
        welcomeEnabled: data.welcomeEnabled || false,
        welcomeChannelId: data.welcomeChannelId || null,
        welcomeMessage: data.welcomeMessage || "",
        goodbyeEnabled: data.goodbyeEnabled || false,
        goodbyeChannelId: data.goodbyeChannelId || null,
        goodbyeMessage: data.goodbyeMessage || "",
      });

      res.json({
        success: true,
        message: "Hoş geldin/Görüşürüz sistemi güncellendi.",
      });
    } catch (error) {
      console.error("Error updating welcome/goodbye:", error);
      res.status(500).json({
        success: false,
        error: "Sistem güncellenirken bir hata oluştu.",
      });
    }
  }
);

router.put(
  "/:serverId/auto-role",
  isAuthenticated,
  hasGuildPermission,
  (req, res) => {
    try {
      const { serverId } = req.params;
      const data = req.body;

      database.setAutoRole(serverId, {
        enabled: data.enabled || false,
        roles: data.roles || [],
      });

      res.json({
        success: true,
        message: "Oto rol sistemi güncellendi.",
      });
    } catch (error) {
      console.error("Error updating auto role:", error);
      res.status(500).json({
        success: false,
        error: "Sistem güncellenirken bir hata oluştu.",
      });
    }
  }
);

router.put(
  "/:serverId/auto-reply",
  isAuthenticated,
  hasGuildPermission,
  (req, res) => {
    try {
      const { serverId } = req.params;
      const data = req.body;

      database.setAutoReply(serverId, {
        enabled: data.enabled || false,
        replies: data.replies || [],
      });

      res.json({
        success: true,
        message: "Oto cevap sistemi güncellendi.",
      });
    } catch (error) {
      console.error("Error updating auto reply:", error);
      res.status(500).json({
        success: false,
        error: "Sistem güncellenirken bir hata oluştu.",
      });
    }
  }
);

router.put(
  "/:serverId/greeting",
  isAuthenticated,
  hasGuildPermission,
  (req, res) => {
    try {
      const { serverId } = req.params;
      const data = req.body;

      database.setGreeting(serverId, {
        enabled: data.enabled || false,
        triggers: data.triggers || [],
        responses: data.responses || [],
      });

      res.json({
        success: true,
        message: "SA-AS sistemi güncellendi.",
      });
    } catch (error) {
      console.error("Error updating greeting:", error);
      res.status(500).json({
        success: false,
        error: "Sistem güncellenirken bir hata oluştu.",
      });
    }
  }
);

router.put("/:serverId", isAuthenticated, hasGuildPermission, (req, res) => {
  try {
    const { serverId } = req.params;
    const { welcomeGoodbye, autoRole, autoReply, greeting } = req.body;

    if (welcomeGoodbye) database.setWelcomeGoodbye(serverId, welcomeGoodbye);
    if (autoRole) database.setAutoRole(serverId, autoRole);
    if (autoReply) database.setAutoReply(serverId, autoReply);
    if (greeting) database.setGreeting(serverId, greeting);

    res.json({
      success: true,
      message: "Tüm sistemler güncellendi.",
    });
  } catch (error) {
    console.error("Error updating systems:", error);
    res.status(500).json({
      success: false,
      error: "Sistemler güncellenirken bir hata oluştu.",
    });
  }
});

module.exports = router;
