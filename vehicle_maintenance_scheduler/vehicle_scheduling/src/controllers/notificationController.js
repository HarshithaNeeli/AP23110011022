const axios = require('axios');
const log = require('../../../logging_middleware/logger');
const { getTopNNotifications } = require('../services/notificationService');

// @desc    Get top 10 priority notifications
// @route   GET /api/notifications/priority
// @access  Private
exports.getTopNotifications = async (req, res, next) => {
    try {
        log('backend', 'info', 'controller', 'Fetching notifications for Priority Inbox', req.token);

        const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
            headers: { Authorization: `Bearer ${req.token}` }
        });

        const allNotifications = response.data || [];
        
        // Calculate top 10 using algorithm
        const topNotifications = getTopNNotifications(allNotifications, 10);

        log('backend', 'info', 'controller', `Returned top ${topNotifications.length} notifications`, req.token);

        res.status(200).json({
            topNotifications: topNotifications
        });
    } catch (error) {
        log('backend', 'error', 'controller', `Failed to fetch notifications: ${error.message}`, req.token);
        res.status(500).json({ success: false, error: 'Failed to process priority notifications' });
    }
};
