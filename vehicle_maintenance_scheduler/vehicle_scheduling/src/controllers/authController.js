const log = require('../../../logging_middleware/logger');

// Dummy auth controller to return a simulated token
// In real life, it would check DB and verify password
exports.login = async (req, res, next) => {
    try {
        log('backend', 'info', 'auth', 'Login attempt', '');
        
        // Returning dummy token or token from ENV
        const token = process.env.EVALUATION_TOKEN || 'dummy-jwt-token';
        
        log('backend', 'info', 'auth', 'Login successful', token);

        res.status(200).json({
            success: true,
            token
        });
    } catch (error) {
        next(error);
    }
};
