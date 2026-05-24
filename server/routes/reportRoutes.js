const express = require('express');
const router = express.Router();
const { getMyReport } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getMyReport);

module.exports = router;
