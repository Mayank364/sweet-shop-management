const User = require('./User');
const Sweet = require('./Sweet');
const { sequelize } = require('../config/database');

const db = {
  sequelize,
  User,
  Sweet
};

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced successfully');
  } catch (error) {
    console.error('❌ Database sync error:', error);
  }
};

module.exports = { ...db, syncDatabase };
