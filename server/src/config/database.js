const db = require("croxydb");

const database = {
  getUser: (userId) => {
    return db.get(`users_${userId}`);
  },

  setUser: (userId, userData) => {
    return db.set(`users_${userId}`, userData);
  },

  deleteUser: (userId) => {
    return db.delete(`users_${userId}`);
  },

  getServerSystems: (serverId) => {
    return db.get(`servers_${serverId}_systems`) || getDefaultSystems();
  },

  setServerSystems: (serverId, systems) => {
    return db.set(`servers_${serverId}_systems`, systems);
  },

  getWelcomeGoodbye: (serverId) => {
    const systems = db.get(`servers_${serverId}_systems`);
    return systems?.welcomeGoodbye || getDefaultSystems().welcomeGoodbye;
  },

  setWelcomeGoodbye: (serverId, data) => {
    const systems =
      db.get(`servers_${serverId}_systems`) || getDefaultSystems();
    systems.welcomeGoodbye = data;
    return db.set(`servers_${serverId}_systems`, systems);
  },

  getAutoRole: (serverId) => {
    const systems = db.get(`servers_${serverId}_systems`);
    return systems?.autoRole || getDefaultSystems().autoRole;
  },

  setAutoRole: (serverId, data) => {
    const systems =
      db.get(`servers_${serverId}_systems`) || getDefaultSystems();
    systems.autoRole = data;
    return db.set(`servers_${serverId}_systems`, systems);
  },

  // Auto Reply System
  getAutoReply: (serverId) => {
    const systems = db.get(`servers_${serverId}_systems`);
    return systems?.autoReply || getDefaultSystems().autoReply;
  },

  setAutoReply: (serverId, data) => {
    const systems =
      db.get(`servers_${serverId}_systems`) || getDefaultSystems();
    systems.autoReply = data;
    return db.set(`servers_${serverId}_systems`, systems);
  },

  getGreeting: (serverId) => {
    const systems = db.get(`servers_${serverId}_systems`);
    return systems?.greeting || getDefaultSystems().greeting;
  },

  setGreeting: (serverId, data) => {
    const systems =
      db.get(`servers_${serverId}_systems`) || getDefaultSystems();
    systems.greeting = data;
    return db.set(`servers_${serverId}_systems`, systems);
  },

  getSession: (sessionId) => {
    return db.get(`sessions_${sessionId}`);
  },

  setSession: (sessionId, sessionData) => {
    return db.set(`sessions_${sessionId}`, sessionData);
  },

  deleteSession: (sessionId) => {
    return db.delete(`sessions_${sessionId}`);
  },

  raw: db,
};

function getDefaultSystems() {
  return {
    welcomeGoodbye: {
      welcomeEnabled: false,
      welcomeChannelId: null,
      welcomeMessage: "",
      goodbyeEnabled: false,
      goodbyeChannelId: null,
      goodbyeMessage: "",
    },
    autoRole: {
      enabled: false,
      roles: [],
    },
    autoReply: {
      enabled: false,
      replies: [],
    },
    greeting: {
      enabled: false,
      triggers: [],
      responses: [],
    },
  };
}

module.exports = { database, getDefaultSystems };
