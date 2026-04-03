const express = require('express');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const dataController = require('../controllers/dataController');

// Get historical accident data
router.get('/data', dataController.getHistoricalData);

// Predict hotspot
router.post('/predict', predictionController.predictHotspot);

module.exports = router;
