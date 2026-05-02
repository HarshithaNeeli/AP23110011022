const express = require('express');
const { login } = require('../controllers/authController');

const router = express.Router();

router.post('/', login);
router.get('/', login); // Exposing GET just in case

module.exports = router;
