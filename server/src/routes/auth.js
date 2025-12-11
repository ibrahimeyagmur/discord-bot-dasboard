const express = require("express");
const { passport } = require("../config/passport");

const router = express.Router();

router.get("/discord", passport.authenticate("discord"));

router.get(
  "/discord/callback",
  passport.authenticate("discord", {
    failureRedirect: `${process.env.CLIENT_URL}?error=auth_failed`,
  }),
  (req, res) => {
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  }
);

router.get("/me", (req, res) => {
  if (req.isAuthenticated()) {
    const { accessToken, refreshToken, guilds, ...safeUser } = req.user;
    return res.json({
      success: true,
      data: safeUser,
    });
  }
  return res.json({
    success: true,
    data: null,
  });
});

router.post("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: "Logout failed",
      });
    }
    req.session.destroy();
    res.json({
      success: true,
      message: "Başarıyla çıkış yapıldı.",
    });
  });
});

module.exports = router;
