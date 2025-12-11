const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

client.once("ready", () => {
  console.log(`🤖 Bot logged in as ${client.user.tag}`);
  console.log(`📊 Serving ${client.guilds.cache.size} servers`);
});

const initBot = async () => {
  try {
    if (process.env.DISCORD_BOT_TOKEN) {
      await client.login(process.env.DISCORD_BOT_TOKEN);
    } else {
      console.warn("⚠️ DISCORD_BOT_TOKEN not set, bot features disabled");
    }
  } catch (error) {
    console.error("❌ Failed to login bot:", error.message);
  }
};

module.exports = { client, initBot };
