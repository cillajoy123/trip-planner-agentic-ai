import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key'
});

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'VoyagrBot API is running' });
});

// Demo mode function - returns sample itinerary
function generateDemoItinerary(prompt, budget, duration) {
  const destinations = ['Paris', 'Tokyo', 'New York', 'Bali', 'London'];
  const destination = destinations[Math.floor(Math.random() * destinations.length)];
  const days = duration || 5;
  const totalBudget = budget || 2000;

  return {
    destination: destination,
    duration: days,
    totalBudget: totalBudget,
    currency: "USD",
    overview: `Experience the best of ${destination} in ${days} days! This carefully curated itinerary balances must-see attractions with authentic local experiences, all within your budget of $${totalBudget}.`,
    itinerary: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      title: `Day ${i + 1}: Exploring ${destination}`,
      activities: [
        {
          time: "09:00 AM",
          activity: "Morning Tour",
          description: "Visit iconic landmarks and attractions",
          cost: 50,
          location: `${destination} City Center`,
          tips: "Book tickets in advance to avoid queues"
        },
        {
          time: "02:00 PM",
          activity: "Cultural Experience",
          description: "Immerse yourself in local culture",
          cost: 30,
          location: "Cultural District",
          tips: "Bring comfortable walking shoes"
        }
      ],
      meals: {
        breakfast: { name: "Local Café", cost: 15, location: "Hotel Area" },
        lunch: { name: "Traditional Restaurant", cost: 25, location: "City Center" },
        dinner: { name: "Fine Dining", cost: 45, location: "Downtown" }
      },
      accommodation: {
        name: "Comfort Hotel",
        type: "3-star Hotel",
        cost: Math.floor(totalBudget / days * 0.3),
        location: "City Center"
      },
      transportation: {
        type: "Public Transit",
        cost: 10,
        details: "Day pass for metro and buses"
      },
      dailyBudget: Math.floor(totalBudget / days)
    })),
    budgetBreakdown: {
      accommodation: Math.floor(totalBudget * 0.35),
      food: Math.floor(totalBudget * 0.25),
      activities: Math.floor(totalBudget * 0.25),
      transportation: Math.floor(totalBudget * 0.10),
      miscellaneous: Math.floor(totalBudget * 0.05)
    },
    packingList: ["Comfortable shoes", "Weather-appropriate clothing", "Travel adapter", "Camera", "Reusable water bottle"],
    travelTips: [
      "Learn a few basic phrases in the local language",
      "Keep copies of important documents",
      "Download offline maps",
      "Respect local customs and traditions"
    ],
    emergencyContacts: {
      embassy: "+1-XXX-XXX-XXXX",
      police: "911",
      medical: "Emergency Services"
    },
    weatherForecast: "Pleasant weather expected throughout your stay",
    localCustoms: ["Tip 15-20% at restaurants", "Dress modestly when visiting religious sites"]
  };
}

// Generate itinerary endpoint
app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const { prompt, budget, duration, preferences } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Check if API key is available, otherwise use demo mode
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo-key') {
      console.log('⚠️  Using DEMO mode - no API key configured');
      const itinerary = generateDemoItinerary(prompt, budget, duration);
      return res.json({
        success: true,
        itinerary,
        generatedAt: new Date().toISOString(),
        demoMode: true,
        message: 'Demo mode active. Add OPENAI_API_KEY for AI-generated itineraries.'
      });
    }

    // Construct a detailed prompt for the AI
    const systemPrompt = `You are an expert travel planner AI. Create detailed, personalized travel itineraries based on user requests. 
    
Your response must be a valid JSON object with the following structure:
{
  "destination": "string",
  "duration": "number (days)",
  "totalBudget": "number",
  "currency": "string (USD, EUR, etc.)",
  "overview": "string (brief trip summary)",
  "itinerary": [
    {
      "day": "number",
      "date": "string (optional)",
      "title": "string",
      "activities": [
        {
          "time": "string",
          "activity": "string",
          "description": "string",
          "cost": "number",
          "location": "string",
          "tips": "string (optional)"
        }
      ],
      "meals": {
        "breakfast": {"name": "string", "cost": "number", "location": "string"},
        "lunch": {"name": "string", "cost": "number", "location": "string"},
        "dinner": {"name": "string", "cost": "number", "location": "string"}
      },
      "accommodation": {
        "name": "string",
        "type": "string",
        "cost": "number",
        "location": "string"
      },
      "transportation": {
        "type": "string",
        "cost": "number",
        "details": "string"
      },
      "dailyBudget": "number"
    }
  ],
  "budgetBreakdown": {
    "accommodation": "number",
    "food": "number",
    "activities": "number",
    "transportation": "number",
    "miscellaneous": "number"
  },
  "packingList": ["string"],
  "travelTips": ["string"],
  "emergencyContacts": {
    "embassy": "string",
    "police": "string",
    "medical": "string"
  },
  "weatherForecast": "string",
  "localCustoms": ["string"]
}

Ensure all costs are realistic and add up correctly. Consider the user's budget constraints and preferences.`;

    const userPrompt = `Create a detailed travel itinerary for: ${prompt}
    
${budget ? `Budget: $${budget}` : 'Budget: Flexible'}
${duration ? `Duration: ${duration} days` : ''}
${preferences ? `Preferences: ${preferences}` : ''}

Please provide a comprehensive, day-by-day itinerary with specific activities, costs, and practical tips.
Return ONLY valid JSON, no markdown formatting.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
    });

    let text = completion.choices[0].message.content;
    
    // Clean up response - remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const itinerary = JSON.parse(text);
    
    res.json({
      success: true,
      itinerary,
      generatedAt: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ 
      error: 'Failed to generate itinerary', 
      details: error.message 
    });
  }
});

// Get real-time weather data
app.post('/api/weather', async (req, res) => {
  try {
    const { destination } = req.body;

    if (!destination) {
      return res.status(400).json({ error: 'Destination is required' });
    }

    // Using OpenWeatherMap API (free tier)
    if (process.env.WEATHER_API_KEY) {
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${destination}&appid=${process.env.WEATHER_API_KEY}&units=metric`
      );

      res.json({
        success: true,
        weather: {
          temperature: weatherResponse.data.main.temp,
          condition: weatherResponse.data.weather[0].main,
          description: weatherResponse.data.weather[0].description,
          humidity: weatherResponse.data.main.humidity,
          windSpeed: weatherResponse.data.wind.speed,
        }
      });
    } else {
      // Return mock data if API key not configured
      res.json({
        success: true,
        weather: {
          temperature: 22,
          condition: 'Clear',
          description: 'Clear sky',
          humidity: 65,
          windSpeed: 5.2,
          note: 'Weather API key not configured. Using sample data.'
        }
      });
    }

  } catch (error) {
    console.error('Error fetching weather:', error);
    res.status(500).json({ 
      error: 'Failed to fetch weather data', 
      details: error.message 
    });
  }
});

// Get currency exchange rates
app.post('/api/exchange-rate', async (req, res) => {
  try {
    const { from, to } = req.body;

    if (!from || !to) {
      return res.status(400).json({ error: 'Both currencies are required' });
    }

    // Using exchangerate-api.com (free tier)
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );

    const rate = response.data.rates[to];

    res.json({
      success: true,
      rate,
      from,
      to,
      lastUpdated: response.data.date
    });

  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    res.status(500).json({ 
      error: 'Failed to fetch exchange rate', 
      details: error.message 
    });
  }
});

// AI Chat assistant for trip support
app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemPrompt = `You are a helpful travel assistant AI. You help travelers with questions about their trip, provide recommendations, solve problems, and offer real-time support. Be concise, friendly, and practical in your responses.`;

    const userMessage = `${context ? `Current trip context: ${JSON.stringify(context)}\n\n` : ''}User message: ${message}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      temperature: 0.7,
    });

    const text = completion.choices[0].message.content;

    res.json({
      success: true,
      response: text,
    });

  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ 
      error: 'Failed to process chat message', 
      details: error.message 
    });
  }
});

// Optimize itinerary based on budget
app.post('/api/optimize-budget', async (req, res) => {
  try {
    const { itinerary, targetBudget } = req.body;

    if (!itinerary || !targetBudget) {
      return res.status(400).json({ error: 'Itinerary and target budget are required' });
    }

    const systemPrompt = `You are a budget optimization expert for travel planning. Given an itinerary and a target budget, suggest modifications to meet the budget while maintaining the quality of the experience. Return a JSON object with optimized itinerary and explanation.`;

    const userPrompt = `Optimize this itinerary to fit a budget of $${targetBudget}:
    
${JSON.stringify(itinerary, null, 2)}

Provide specific suggestions for cost reduction while keeping the trip enjoyable.
Return ONLY valid JSON, no markdown formatting.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
    });

    let text = completion.choices[0].message.content;
    
    // Clean up response - remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const optimized = JSON.parse(text);
    
    res.json({
      success: true,
      optimized,
    });

  } catch (error) {
    console.error('Error optimizing budget:', error);
    res.status(500).json({ 
      error: 'Failed to optimize budget', 
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 VoyagrBot server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
  
  if (!process.env.OPENAI_API_KEY) {
    console.warn('⚠️  WARNING: OPENAI_API_KEY not set. Running in DEMO mode.');
  } else {
    console.log('✅ OpenAI API key configured');
  }
});
