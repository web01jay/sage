const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./utils/db');
const indexRoutes = require('./routes/index');
const logger = require('./utils/logger.js');

const app = express();
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
connectDB().then(() => {
    logger.info('Database connected successfully');
}).catch((error) => {
    logger.error('Database connection failed:', error);
    process.exit(1);
});

// Middleware
// CORS Middleware
const corsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:5173', "https://webwithjay.vercel.app/"], // Replace with your frontend URL
  withCredentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routes
const version = process.env.API_VERSION || 'v1';
app.use(`/api/${version}`, indexRoutes);

// Start the server
app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
});
