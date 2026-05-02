const express = require('express');
const { getTopNotifications } = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/notifications/priority
router.get('/priority', protect, getTopNotifications);

module.exports = router;
