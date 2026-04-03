import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const getHistoricalData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/data`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching historical data:', error);
    return [];
  }
};

export const predictHotspot = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/predict`, data);
    return response.data;
  } catch (error) {
    console.error('Error predicting hotspot:', error);
    return { success: false, message: 'API Call Failed' };
  }
};
