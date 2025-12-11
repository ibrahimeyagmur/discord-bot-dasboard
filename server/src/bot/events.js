const { client } = require("../config/discord");
const { database } = require("../config/database");

client.on("guildMemberAdd", async (member) => {
  try {
    const serverId = member.guild.id;
    const systems = database.getServerSystems(serverId);

    if (
      systems.welcomeGoodbye.welcomeEnabled &&
      systems.welcomeGoodbye.welcomeChannelId
    ) {
      const channel = member.guild.channels.cache.get(
        systems.welcomeGoodbye.welcomeChannelId
      );
      if (channel) {
        const message = systems.welcomeGoodbye.welcomeMessage
          .replace(/{user}/g, `<@${member.id}>`)
          .replace(/{username}/g, member.user.username)
          .replace(/{server}/g, member.guild.name)
          .replace(/{memberCount}/g, member.guild.memberCount.toString());

        await channel.send(message);
      }
    }

    if (systems.autoRole.enabled && systems.autoRole.roles.length > 0) {
      for (const roleConfig of systems.autoRole.roles) {
        const role = member.guild.roles.cache.get(roleConfig.roleId);
        if (role) {
          try {
            await member.roles.add(role);
          } catch (err) {
            console.error(
              `Failed to add role ${roleConfig.roleName} to ${member.user.tag}:`,
              err.message
            );
          }
        }
      }
    }
  } catch (error) {
    console.error("Error in guildMemberAdd event:", error);
  }
});

client.on("guildMemberRemove", async (member) => {
  try {
    const serverId = member.guild.id;
    const systems = database.getServerSystems(serverId);

    if (
      systems.welcomeGoodbye.goodbyeEnabled &&
      systems.welcomeGoodbye.goodbyeChannelId
    ) {
      const channel = member.guild.channels.cache.get(
        systems.welcomeGoodbye.goodbyeChannelId
      );
      if (channel) {
        const message = systems.welcomeGoodbye.goodbyeMessage
          .replace(/{user}/g, member.user.username)
          .replace(/{username}/g, member.user.username)
          .replace(/{server}/g, member.guild.name)
          .replace(/{memberCount}/g, member.guild.memberCount.toString());

        await channel.send(message);
      }
    }
  } catch (error) {
    console.error("Error in guildMemberRemove event:", error);
  }
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  try {
    const serverId = message.guild.id;
    const systems = database.getServerSystems(serverId);
    const content = message.content.toLowerCase().trim();

    if (systems.greeting.enabled && systems.greeting.triggers.length > 0) {
      const isGreeting = systems.greeting.triggers.some(
        (trigger) =>
          content === trigger.toLowerCase() ||
          content.startsWith(trigger.toLowerCase() + " ")
      );

      if (isGreeting && systems.greeting.responses.length > 0) {
        const randomResponse =
          systems.greeting.responses[
            Math.floor(Math.random() * systems.greeting.responses.length)
          ];
        await message.reply(randomResponse);
        return; 
      }
    }

    if (systems.autoReply.enabled && systems.autoReply.replies.length > 0) {
      for (const reply of systems.autoReply.replies) {
        if (!reply.enabled) continue;

        let matched = false;
        const trigger = reply.trigger.toLowerCase();

        switch (reply.matchType) {
          case "exact":
            matched = content === trigger;
            break;
          case "startsWith":
            matched = content.startsWith(trigger);
            break;
          case "contains":
          default:
            matched = content.includes(trigger);
            break;
        }

        if (matched) {
          await message.reply(reply.response);
          break; 
        }
      }
    }
  } catch (error) {
    console.error("Error in messageCreate event:", error);
  }
});

client.on("guildCreate", (guild) => {
  console.log(`✅ Bot added to: ${guild.name} (${guild.id})`);
});

client.on("guildDelete", (guild) => {
  console.log(`❌ Bot removed from: ${guild.name} (${guild.id})`);
});

module.exports = {};
