const axios = require('axios');
const log = require('../../../logging_middleware/logger');

// @desc    Get all depots
// @route   GET /api/depots
// @access  Private
exports.getDepots = async (req, res, next) => {
    try {
        log('backend', 'info', 'controller', 'Fetching depots from external API', req.token);
        
        const response = await axios.get('http://20.207.122.201/evaluation-service/depots', {
            headers: { Authorization: `Bearer ${req.token}` }
        });

        res.status(200).json({
            success: true,
            data: response.data
        });
    } catch (error) {
        log('backend', 'error', 'controller', `Error fetching depots: ${error.message}`, req.token);
        res.status(500).json({ success: false, error: 'Failed to fetch depots from evaluation service' });
    }
};

// @desc    Get all vehicle tasks
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res, next) => {
    try {
        log('backend', 'info', 'controller', 'Fetching vehicles/tasks from external API', req.token);
        
        const response = await axios.get('http://20.207.122.201/evaluation-service/vehicles', {
            headers: { Authorization: `Bearer ${req.token}` }
        });

        res.status(200).json({
            success: true,
            data: response.data
        });
    } catch (error) {
        log('backend', 'error', 'controller', `Error fetching tasks: ${error.message}`, req.token);
        res.status(500).json({ success: false, error: 'Failed to fetch tasks from evaluation service' });
    }
};
