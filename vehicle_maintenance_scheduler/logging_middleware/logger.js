const axios = require('axios');

/**
 * Reusable logger middleware/utility to send logs to evaluation service.
 * 
 * @param {string} stack - 'backend' or 'frontend'
 * @param {string} level - 'debug', 'info', 'warn', 'error', 'fatal'
 * @param {string} pkg - 'cache', 'controller', 'cron_job', 'db', 'domain', 'handler', 'repository', 'route', 'service', 'auth', 'config', 'middleware', 'utils'
 * @param {string} message - The log message string
 * @param {string} token - The Bearer token for authentication
 */
const log = async (stack, level, pkg, message, token) => {
    try {
        const payload = {
            stack,
            level,
            package: pkg,
            message
        };

        const config = {
            headers: {}
        };

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Using a background request to not block execution
        axios.post('http://20.207.122.201/evaluation-service/logs', payload, config)
            .then(() => {
                console.log(`[EXTERNAL LOG] ${level.toUpperCase()} [${pkg}]: ${message}`);
            })
            .catch(err => {
                console.error(`[LOCAL LOG] ${level.toUpperCase()} [${pkg}]: ${message} (Failed to send: ${err.message})`);
            });

    } catch (error) {
        console.error('Logger execution error:', error.message);
    }
};

module.exports = log;
