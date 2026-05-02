const jwt = require('jsonwebtoken');
const log = require('../../../logging_middleware/logger');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } else if (process.env.EVALUATION_TOKEN) {
        // Fallback to env token if not provided in header
        token = process.env.EVALUATION_TOKEN;
    }

    if (!token) {
        log('backend', 'warn', 'middleware', 'Not authorized to access this route, no token provided', token);
        return res.status(401).json({ success: false, error: 'Not authorized to access this route' });
    }

    try {
        // Attach token to request so it can be passed to external API calls
        req.token = token;
        
        // Example JWT verification (if you are actually signing your own tokens)
        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // req.user = decoded;

        next();
    } catch (err) {
        log('backend', 'error', 'middleware', 'Not authorized to access this route, invalid token', token);
        return res.status(401).json({ success: false, error: 'Not authorized to access this route' });
    }
};

module.exports = { protect };
