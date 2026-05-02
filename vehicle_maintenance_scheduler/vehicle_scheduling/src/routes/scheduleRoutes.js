const express = require('express');
const { optimizeSchedule } = require('../controllers/scheduleController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/optimize/:depotId', protect, optimizeSchedule);

module.exports = router;
