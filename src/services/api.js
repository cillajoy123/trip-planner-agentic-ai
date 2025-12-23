const API_BASE_URL = '/api';

export const generateItinerary = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-itinerary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to generate itinerary';
      try {
        const error = await response.json();
        errorMessage = error.details || error.error || errorMessage;
      } catch (e) {
        // If JSON parsing fails, use status text
        errorMessage = response.statusText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    const text = await response.text();
    if (!text) {
      throw new Error('Empty response from server');
    }

    try {
      return JSON.parse(text);
    } catch (e) {
      console.error('Failed to parse JSON:', text);
      throw new Error('Invalid response format from server');
    }
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const getWeather = async (destination) => {
  try {
    const response = await fetch(`${API_BASE_URL}/weather`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ destination }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    return await response.json();
  } catch (error) {
    console.error('Weather API Error:', error);
    throw error;
  }
};

export const getExchangeRate = async (from, to) => {
  try {
    const response = await fetch(`${API_BASE_URL}/exchange-rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch exchange rate');
    }

    return await response.json();
  } catch (error) {
    console.error('Exchange Rate API Error:', error);
    throw error;
  }
};

export const chatWithAssistant = async (message, context) => {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, context }),
    });

    if (!response.ok) {
      throw new Error('Failed to send chat message');
    }

    return await response.json();
  } catch (error) {
    console.error('Chat API Error:', error);
    throw error;
  }
};

export const optimizeBudget = async (itinerary, targetBudget) => {
  try {
    const response = await fetch(`${API_BASE_URL}/optimize-budget`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ itinerary, targetBudget }),
    });

    if (!response.ok) {
      throw new Error('Failed to optimize budget');
    }

    return await response.json();
  } catch (error) {
    console.error('Budget Optimization API Error:', error);
    throw error;
  }
};
