const express = require('express');
const { getMonthlySummary, getYearlySummary } = require('../controllers/summaryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/monthly', getMonthlySummary);
router.get('/yearly', getYearlySummary);

module.exports = router;
