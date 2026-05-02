const express = require('express');
const { getDepots, getTasks } = require('../controllers/vehicleController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Define explicit endpoints
router.get('/depots', protect, getDepots);
router.get('/tasks', protect, getTasks);
router.get('/vehicles', protect, getTasks); // /api/tasks and /api/vehicles return the same data

module.exports = router;
