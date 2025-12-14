const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { testConnection, syncDatabase } = require('./models');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/sweets', require('./routes/sweetRoutes'));

app.get('/', (req, res) => {
  res.json({ message: 'Sweet Shop API is running' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await testConnection();
  await syncDatabase();
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();

module.exports = app;
