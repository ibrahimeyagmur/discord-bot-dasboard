const passport = require("passport");
const DiscordStrategy = require("passport-discord").Strategy;
const { database } = require("./database");

const scopes = ["identify", "email", "guilds"];

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = database.getUser(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

const initPassport = () => {
  passport.use(
    new DiscordStrategy(
      {
        clientID: process.env.DISCORD_CLIENT_ID,
        clientSecret: process.env.DISCORD_CLIENT_SECRET,
        callbackURL: `http://localhost:${
          process.env.PORT || 3001
        }/api/auth/discord/callback`,
        scope: scopes,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const userData = {
            id: profile.id,
            username: profile.username,
            discriminator: profile.discriminator || "0",
            avatarUrl: profile.avatar
              ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png`
              : `https://cdn.discordapp.com/embed/avatars/${
                  parseInt(profile.id) % 5
                }.png`,
            email: profile.email,
            accessToken,
            refreshToken,
            guilds: profile.guilds || [],
            createdAt: new Date().toISOString(),
          };

          database.setUser(profile.id, userData);

          return done(null, userData);
        } catch (error) {
          return done(error, null);
        }
      }
    )
  );
};

module.exports = { passport, initPassport };
