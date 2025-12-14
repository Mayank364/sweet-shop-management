const User = require('./User');
const Sweet = require('./Sweet');
const { sequelize, testConnection } = require('../config/database');

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced successfully');
  } catch (error) {
    console.error('❌ Database sync error:', error);
  }
};

module.exports = { 
  sequelize, 
  User, 
  Sweet, 
  testConnection, 
  syncDatabase 
};
