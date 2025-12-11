const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({
    success: false,
    error: "Unauthorized",
    message: "Bu işlem için giriş yapmanız gerekiyor.",
  });
};

const hasGuildPermission = async (req, res, next) => {
  const { serverId } = req.params;
  const user = req.user;

  if (!user || !user.guilds) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized",
    });
  }

  const guild = user.guilds.find((g) => g.id === serverId);

  if (!guild) {
    return res.status(403).json({
      success: false,
      error: "Forbidden",
      message: "Bu sunucuya erişim izniniz yok.",
    });
  }

  const permissions = BigInt(guild.permissions);
  const ADMINISTRATOR = BigInt(0x8);
  const MANAGE_GUILD = BigInt(0x20);

  if (
    (permissions & ADMINISTRATOR) === ADMINISTRATOR ||
    (permissions & MANAGE_GUILD) === MANAGE_GUILD
  ) {
    req.guild = guild;
    return next();
  }

  return res.status(403).json({
    success: false,
    error: "Forbidden",
    message: "Bu sunucuda yönetici izniniz yok.",
  });
};

module.exports = { isAuthenticated, hasGuildPermission };
