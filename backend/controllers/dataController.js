const fs = require('fs');
const path = require('path');

exports.getHistoricalData = (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../data/accidents.json');
    const rawData = fs.readFileSync(dataPath);
    const accidents = JSON.parse(rawData);
    res.status(200).json({ success: true, data: accidents });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
