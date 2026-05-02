const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { errorHandler } = require('./middleware/errorMiddleware');
const log = require('../../logging_middleware/logger');

// Load env vars
dotenv.config();

// Route files
const authRoutes = require('./routes/authRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Initial generic logger for incoming requests
app.use((req, res, next) => {
    log('backend', 'info', 'middleware', `Incoming request: ${req.method} ${req.url}`);
    next();
});

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api', vehicleRoutes); // Routes for /depots, /tasks, /vehicles
app.use('/api/schedule', scheduleRoutes);
app.use('/api/notifications', notificationRoutes);

// Custom error handler
app.use(errorHandler);

module.exports = app;
