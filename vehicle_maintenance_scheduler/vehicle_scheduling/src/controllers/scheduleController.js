const axios = require('axios');
const log = require('../../../logging_middleware/logger');
const { knapsack } = require('../services/knapsackService');

// @desc    Optimize schedule for a given depot using 0/1 Knapsack
// @route   POST /api/schedule/optimize/:depotId
// @access  Private
exports.optimizeSchedule = async (req, res, next) => {
    try {
        const depotId = parseInt(req.params.depotId, 10);
        log('backend', 'info', 'controller', `Optimizing schedule for depot ${depotId}`, req.token);

        // Fetch depots and vehicles
        const [depotsRes, vehiclesRes] = await Promise.all([
            axios.get('http://20.207.122.201/evaluation-service/depots', { headers: { Authorization: `Bearer ${req.token}` } }),
            axios.get('http://20.207.122.201/evaluation-service/vehicles', { headers: { Authorization: `Bearer ${req.token}` } })
        ]);

        const depots = depotsRes.data || [];
        const tasks = vehiclesRes.data || [];

        // Find depot
        const depot = depots.find(d => String(d.ID || d.id) === String(depotId));

        if (!depot) {
            log('backend', 'warn', 'controller', `Depot ${depotId} not found`, req.token);
            return res.status(404).json({ success: false, error: 'Depot not found' });
        }

        const availableHours = parseInt(depot.MechanicHours || depot.mechanicHours, 10);

        // Calculate optimal schedule using Knapsack
        const result = knapsack(availableHours, tasks);

        log('backend', 'info', 'service', `Schedule optimized. Max Impact: ${result.maxImpact}`, req.token);

        res.status(200).json({
            depotId: depotId,
            availableHours: availableHours,
            selectedTasks: result.selectedTasks,
            totalHoursUsed: result.totalHoursUsed,
            maxImpact: result.maxImpact
        });
    } catch (error) {
        log('backend', 'error', 'controller', `Schedule optimization failed: ${error.message}`, req.token);
        res.status(500).json({ success: false, error: 'Failed to optimize schedule' });
    }
};
