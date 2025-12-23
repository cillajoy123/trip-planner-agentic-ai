# 📡 API Documentation

## Base URL

**Development**: `http://localhost:3001/api`  
**Production**: `https://your-domain.com/api`

## Authentication

Currently, the API does not require authentication for client requests. The OpenAI API key is stored securely on the server side.

## Endpoints

### 1. Health Check

Check if the API server is running.

**Endpoint**: `GET /api/health`

**Request**: No parameters required

**Response**:
```json
{
  "status": "ok",
  "message": "AI Trip Planner API is running"
}
```

**Status Codes**:
- `200 OK`: Server is running

---

### 2. Generate Itinerary

Generate a personalized travel itinerary based on user input.

**Endpoint**: `POST /api/generate-itinerary`

**Request Body**:
```json
{
  "prompt": "string (required)",
  "budget": "number (optional)",
  "duration": "number (optional)",
  "preferences": "string (optional)"
}
```

**Parameters**:
- `prompt` (string, required): Natural language description of the trip
- `budget` (number, optional): Total budget in USD
- `duration` (number, optional): Trip duration in days
- `preferences` (string, optional): Special preferences (dietary, interests, etc.)

**Example Request**:
```json
{
  "prompt": "I want a romantic 5-day trip to Paris with my partner",
  "budget": 3000,
  "duration": 5,
  "preferences": "Love art museums and fine dining"
}
```

**Response**:
```json
{
  "success": true,
  "itinerary": {
    "destination": "Paris, France",
    "duration": 5,
    "totalBudget": 3000,
    "currency": "USD",
    "overview": "Experience the magic of Paris...",
    "itinerary": [
      {
        "day": 1,
        "date": "Day 1",
        "title": "Arrival & Eiffel Tower",
        "activities": [
          {
            "time": "10:00 AM",
            "activity": "Hotel Check-in",
            "description": "Arrive and settle in",
            "cost": 50,
            "location": "Latin Quarter",
            "tips": "Book transfer in advance"
          }
        ],
        "meals": {
          "breakfast": {
            "name": "Hotel Breakfast",
            "cost": 15,
            "location": "Hotel"
          },
          "lunch": {
            "name": "Café de Flore",
            "cost": 35,
            "location": "Saint-Germain"
          },
          "dinner": {
            "name": "Le Jules Verne",
            "cost": 120,
            "location": "Eiffel Tower"
          }
        },
        "accommodation": {
          "name": "Hotel Le Petit Paris",
          "type": "3-star Hotel",
          "cost": 150,
          "location": "Latin Quarter"
        },
        "transportation": {
          "type": "Metro Pass",
          "cost": 20,
          "details": "5-day Paris Visite pass"
        },
        "dailyBudget": 390
      }
    ],
    "budgetBreakdown": {
      "accommodation": 750,
      "food": 850,
      "activities": 600,
      "transportation": 200,
      "miscellaneous": 100
    },
    "packingList": [
      "Passport",
      "Comfortable shoes",
      "Camera"
    ],
    "travelTips": [
      "Learn basic French phrases",
      "Book museums in advance"
    ],
    "emergencyContacts": {
      "embassy": "US Embassy: +33 1 43 12 22 22",
      "police": "17",
      "medical": "15"
    },
    "weatherForecast": "Spring: 12-18°C, partly cloudy",
    "localCustoms": [
      "Greet with 'Bonjour'",
      "Tipping not mandatory"
    ]
  },
  "generatedAt": "2025-10-09T12:37:48.000Z"
}
```

**Status Codes**:
- `200 OK`: Itinerary generated successfully
- `400 Bad Request`: Missing or invalid parameters
- `500 Internal Server Error`: Server or OpenAI API error

**Error Response**:
```json
{
  "error": "Failed to generate itinerary",
  "details": "Error message details"
}
```

---

### 3. Chat with AI Assistant

Send a message to the AI travel assistant for help and recommendations.

**Endpoint**: `POST /api/chat`

**Request Body**:
```json
{
  "message": "string (required)",
  "context": "object (optional)"
}
```

**Parameters**:
- `message` (string, required): User's question or message
- `context` (object, optional): Current itinerary or trip context

**Example Request**:
```json
{
  "message": "What's the best time to visit the Eiffel Tower?",
  "context": {
    "destination": "Paris",
    "duration": 5
  }
}
```

**Response**:
```json
{
  "success": true,
  "response": "The best time to visit the Eiffel Tower is early morning (around 9 AM when it opens) or late evening (after 7 PM) to avoid the largest crowds. For the most magical experience, visit at sunset to see Paris transition from day to night. Book tickets online in advance to skip the long queues."
}
```

**Status Codes**:
- `200 OK`: Response generated successfully
- `400 Bad Request`: Missing message
- `500 Internal Server Error`: Server or OpenAI API error

---

### 4. Optimize Budget

Get AI-powered suggestions to optimize an itinerary to fit a target budget.

**Endpoint**: `POST /api/optimize-budget`

**Request Body**:
```json
{
  "itinerary": "object (required)",
  "targetBudget": "number (required)"
}
```

**Parameters**:
- `itinerary` (object, required): Current itinerary object
- `targetBudget` (number, required): Target budget in USD

**Example Request**:
```json
{
  "itinerary": {
    "destination": "Paris",
    "totalBudget": 3000,
    "itinerary": [...]
  },
  "targetBudget": 2500
}
```

**Response**:
```json
{
  "success": true,
  "optimized": {
    "summary": "Your itinerary has been optimized to fit a $2,500 budget while maintaining quality experiences.",
    "suggestions": [
      "Switch to a 2-star hotel in the same area (save $200)",
      "Replace one fine dining experience with a bistro (save $80)",
      "Use walking instead of taxis where possible (save $50)",
      "Visit free museums on first Sunday of month (save $40)",
      "Buy groceries for some breakfasts (save $60)"
    ],
    "newBudget": 2470,
    "savings": 530,
    "modifiedItinerary": {
      // Updated itinerary object
    }
  }
}
```

**Status Codes**:
- `200 OK`: Optimization completed successfully
- `400 Bad Request`: Missing parameters
- `500 Internal Server Error`: Server or OpenAI API error

---

### 5. Get Weather Data

Fetch real-time weather information for a destination.

**Endpoint**: `POST /api/weather`

**Request Body**:
```json
{
  "destination": "string (required)"
}
```

**Parameters**:
- `destination` (string, required): City or location name

**Example Request**:
```json
{
  "destination": "Paris"
}
```

**Response** (with API key configured):
```json
{
  "success": true,
  "weather": {
    "temperature": 18,
    "condition": "Clear",
    "description": "Clear sky",
    "humidity": 65,
    "windSpeed": 5.2
  }
}
```

**Response** (without API key):
```json
{
  "success": true,
  "weather": {
    "temperature": 22,
    "condition": "Clear",
    "description": "Clear sky",
    "humidity": 65,
    "windSpeed": 5.2,
    "note": "Weather API key not configured. Using sample data."
  }
}
```

**Status Codes**:
- `200 OK`: Weather data retrieved
- `400 Bad Request`: Missing destination
- `500 Internal Server Error`: API error

---

### 6. Get Exchange Rate

Get current currency exchange rates.

**Endpoint**: `POST /api/exchange-rate`

**Request Body**:
```json
{
  "from": "string (required)",
  "to": "string (required)"
}
```

**Parameters**:
- `from` (string, required): Source currency code (e.g., "USD")
- `to` (string, required): Target currency code (e.g., "EUR")

**Example Request**:
```json
{
  "from": "USD",
  "to": "EUR"
}
```

**Response**:
```json
{
  "success": true,
  "rate": 0.92,
  "from": "USD",
  "to": "EUR",
  "lastUpdated": "2025-10-09"
}
```

**Status Codes**:
- `200 OK`: Exchange rate retrieved
- `400 Bad Request`: Missing currency codes
- `500 Internal Server Error`: API error

---

## Error Handling

All endpoints follow a consistent error response format:

```json
{
  "error": "Error message",
  "details": "Detailed error information"
}
```

### Common Error Codes

- `400 Bad Request`: Invalid or missing parameters
- `401 Unauthorized`: Authentication failed (if implemented)
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error
- `503 Service Unavailable`: External API unavailable

## Rate Limiting

Currently, no rate limiting is implemented. In production, consider:
- Rate limiting per IP address
- Rate limiting per API key (if authentication is added)
- OpenAI API rate limits apply

## Best Practices

### 1. Error Handling
Always handle errors gracefully:
```javascript
try {
  const response = await fetch('/api/generate-itinerary', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.details || error.error);
  }
  
  const result = await response.json();
  // Handle success
} catch (error) {
  // Handle error
  console.error('API Error:', error);
}
```

### 2. Timeouts
Set reasonable timeouts for API calls:
```javascript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds

try {
  const response = await fetch('/api/generate-itinerary', {
    method: 'POST',
    signal: controller.signal,
    // ... other options
  });
} finally {
  clearTimeout(timeoutId);
}
```

### 3. Retry Logic
Implement retry logic for failed requests:
```javascript
async function fetchWithRetry(url, options, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

### 4. Request Validation
Validate data before sending:
```javascript
function validateItineraryRequest(data) {
  if (!data.prompt || data.prompt.trim().length === 0) {
    throw new Error('Prompt is required');
  }
  
  if (data.budget && (data.budget < 0 || data.budget > 1000000)) {
    throw new Error('Budget must be between 0 and 1,000,000');
  }
  
  if (data.duration && (data.duration < 1 || data.duration > 365)) {
    throw new Error('Duration must be between 1 and 365 days');
  }
  
  return true;
}
```

## OpenAI API Considerations

### Token Limits
- GPT-4 Turbo: 128,000 tokens context window
- Response limited to 4,000 tokens in current implementation
- Adjust `max_tokens` parameter as needed

### Cost Management
- GPT-4 Turbo pricing: ~$0.01 per 1K input tokens, ~$0.03 per 1K output tokens
- Average itinerary generation: ~1,000-2,000 tokens
- Estimated cost per itinerary: $0.05-$0.10

### Response Time
- Typical response time: 10-30 seconds
- Depends on prompt complexity and API load
- Implement loading states in UI

## Testing the API

### Using cURL

**Health Check**:
```bash
curl http://localhost:3001/api/health
```

**Generate Itinerary**:
```bash
curl -X POST http://localhost:3001/api/generate-itinerary \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "3-day trip to Paris, budget $1500",
    "budget": 1500,
    "duration": 3
  }'
```

**Chat**:
```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What should I pack for Paris in spring?"
  }'
```

### Using Postman

1. Import the API endpoints
2. Set base URL: `http://localhost:3001/api`
3. Create requests for each endpoint
4. Save as collection for reuse

### Using JavaScript Fetch

```javascript
// Generate Itinerary
const response = await fetch('http://localhost:3001/api/generate-itinerary', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    prompt: '5-day trip to Tokyo',
    budget: 2500,
    duration: 5,
    preferences: 'Love anime and traditional culture'
  })
});

const data = await response.json();
console.log(data);
```

## Webhook Support (Future)

Potential webhook implementation for long-running operations:

```json
{
  "webhookUrl": "https://your-app.com/webhook",
  "prompt": "Complex multi-city itinerary..."
}
```

Response:
```json
{
  "jobId": "abc123",
  "status": "processing",
  "estimatedTime": 45
}
```

## API Versioning (Future)

When implementing versioning:
- Use URL versioning: `/api/v1/generate-itinerary`
- Maintain backward compatibility
- Deprecation notices in responses

## Security Headers

Recommended security headers for production:

```javascript
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  next();
});
```

---

**For support or questions about the API, refer to the main README.md or SETUP_GUIDE.md**
