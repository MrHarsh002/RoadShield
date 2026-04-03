exports.predictHotspot = (req, res) => {
  try {
    const { lat, lng, weather, timeOfDay } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ success: false, message: 'Latitude and Longitude are required.' });
    }

    // Heuristics for mock prediction
    let riskScore = 20; // Base risk
    let severity = 'Low';
    let suggestion = 'Drive safely and maintain speed limits.';

    if (weather === 'Rain' || weather === 'Snow' || weather === 'Fog') {
      riskScore += 40;
      suggestion = 'Reduce speed by 20% and use fog lights or headlights.';
    }

    if (timeOfDay === 'Night') {
      riskScore += 30;
      if (weather === 'Clear') suggestion = 'Visibility is low, drive cautiously and stay alert.';
    } else if (timeOfDay === 'Morning') {
      riskScore += 10;
    }

    // Randomize slightly
    riskScore += Math.floor(Math.random() * 10);

    if (riskScore > 100) riskScore = 98; // Cap at 98%

    let alertMessage = null;
    if (riskScore >= 75) {
      severity = 'High';
      alertMessage = '⚠️ DANGER: You are entering a High-Risk Zone!';
      suggestion = 'CRITICAL: High accident probability detected. Reduce speed immediately, strictly follow traffic signals, and maintain gap from other vehicles.';
    } else if (riskScore >= 45) {
      severity = 'Medium';
      alertMessage = '⚠️ Be cautious, accident-prone area ahead.';
    }

    res.status(200).json({
      success: true,
      prediction: {
        location: { lat, lng },
        riskProbability: riskScore,
        predictedSeverity: severity,
        factors: { weather, timeOfDay },
        suggestion,
        alertMessage
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Prediction failed.' });
  }
};
