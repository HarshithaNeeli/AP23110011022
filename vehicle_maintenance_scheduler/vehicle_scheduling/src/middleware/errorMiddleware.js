const log = require('../../../logging_middleware/logger');

const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Log to external service
    log('backend', 'error', 'handler', err.message || 'Server Error', req.token);

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Server Error'
    });
};

module.exports = { errorHandler };
