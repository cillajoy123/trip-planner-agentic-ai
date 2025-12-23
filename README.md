<<<<<<< HEAD
# trip-planner-agentic-ai
VoyagerBot is an autonomous navigation and exploration agent designed for trip planning. It leverages agents to intelligently process tasks, map environments, and execute complex commands with precision.
=======
# 🌍 AI Trip Planner

A fully functional, AI-powered trip planner website that creates personalized, real-time, and budget-conscious travel itineraries based on natural language prompts. Built with React, Node.js, Express, and OpenAI GPT-4.

![AI Trip Planner](https://img.shields.io/badge/AI-Powered-blue)
![React](https://img.shields.io/badge/React-18.2-61dafb)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-412991)

## ✨ Features

### 🤖 AI-Powered Itinerary Generation
- **Natural Language Input**: Simply describe your trip in plain English
- **GPT-4 Integration**: Advanced AI creates detailed, personalized itineraries
- **Real-time Generation**: Get comprehensive travel plans in seconds

### 💰 Budget Management
- **Budget-Conscious Planning**: Optimized recommendations within your budget
- **Detailed Breakdown**: See costs for accommodation, food, activities, and transportation
- **Budget Optimizer**: AI-powered tool to adjust itinerary to meet target budget
- **Visual Budget Charts**: Interactive breakdown of expenses by category

### 📅 Comprehensive Itineraries
- **Day-by-Day Planning**: Detailed schedule with times and activities
- **Activity Recommendations**: Curated experiences based on your interests
- **Meal Suggestions**: Restaurant recommendations with costs and locations
- **Accommodation Options**: Hotels and lodging tailored to your budget
- **Transportation Details**: Local transport options and costs

### 🎯 Personalization
- **Preference-Based**: Customize based on interests (culture, food, adventure, etc.)
- **Duration Flexible**: Plan trips from weekend getaways to extended vacations
- **Multiple Destinations**: Support for single or multi-city trips

### 💬 AI Travel Assistant
- **Real-time Chat Support**: Ask questions about your trip anytime
- **Context-Aware**: Assistant knows your itinerary and provides relevant help
- **Problem Solving**: Get help with travel issues, changes, or recommendations

### 📦 Additional Features
- **Packing Lists**: Customized lists based on destination and activities
- **Travel Tips**: Local customs, etiquette, and insider advice
- **Emergency Contacts**: Important numbers for embassy, police, and medical services
- **Weather Information**: Current conditions and forecasts
- **Download & Share**: Export itinerary as JSON or share with friends

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **OpenAI API Key** (required for AI features)

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd "c:\Users\hp\Desktop\trip planner"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env`:
     ```bash
     copy .env.example .env
     ```
   - Edit `.env` and add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_openai_api_key_here
     PORT=3001
     ```

4. **Get an OpenAI API Key**:
   - Visit [OpenAI Platform](https://platform.openai.com/)
   - Sign up or log in
   - Navigate to API Keys section
   - Create a new API key
   - Copy and paste it into your `.env` file

### Running the Application

**Development Mode** (runs both frontend and backend):
```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

**Production Build**:
```bash
npm run build
npm run preview
```

## 📖 Usage Guide

### Creating Your First Itinerary

1. **Open the application** in your browser (http://localhost:3000)

2. **Describe your trip** in the main text area. Examples:
   - "Plan a romantic 5-day trip to Paris for two people with a budget of $3000"
   - "I want to explore Tokyo for a week, love anime and traditional culture, budget $2500"
   - "Family vacation to Orlando with kids, 7 days, theme parks and relaxation, $5000 budget"

3. **Optional**: Fill in specific details:
   - **Budget**: Your total budget in USD
   - **Duration**: Number of days
   - **Preferences**: Special interests, dietary restrictions, etc.

4. **Click "Generate Itinerary"** and wait for AI to create your plan (usually 10-30 seconds)

### Exploring Your Itinerary

Once generated, you'll see:

- **Overview**: Destination, duration, total budget, and weather forecast
- **Daily Schedule**: Expandable day-by-day breakdown with:
  - Activities with times, descriptions, and costs
  - Meal recommendations (breakfast, lunch, dinner)
  - Accommodation details
  - Transportation options
- **Budget Breakdown**: Visual charts showing expense distribution
- **Packing List**: Items to bring based on your trip
- **Travel Tips**: Local customs, etiquette, and practical advice
- **Emergency Contacts**: Important numbers for safety

### Using the Budget Optimizer

1. Navigate to the **Budget** tab
2. Click **"Optimize Budget"**
3. Enter your target budget
4. Click **"Optimize"**
5. Review AI suggestions for cost reduction

### Chat with AI Assistant

1. Click the **chat bubble** icon in the bottom-right corner
2. Ask questions about your trip:
   - "What's the best time to visit the Eiffel Tower?"
   - "Are there vegetarian options near my hotel?"
   - "How do I get from the airport to my hotel?"
3. Get instant, context-aware responses

### Downloading & Sharing

- **Download**: Click the download icon to save itinerary as JSON
- **Share**: Click the share icon to share via native share or copy to clipboard

## 🏗️ Project Structure

```
trip planner/
├── server/
│   └── index.js              # Express backend with OpenAI integration
├── src/
│   ├── components/
│   │   ├── TripPlanner.jsx   # Main input form
│   │   ├── ItineraryView.jsx # Itinerary display
│   │   ├── BudgetOptimizer.jsx # Budget optimization tool
│   │   └── ChatAssistant.jsx # AI chat interface
│   ├── services/
│   │   └── api.js            # API service functions
│   ├── lib/
│   │   └── utils.js          # Utility functions
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS config
└── .env.example              # Environment variables template
```

## 🔧 API Endpoints

### Backend API (http://localhost:3001/api)

- **POST /api/generate-itinerary**: Generate new itinerary
  ```json
  {
    "prompt": "string",
    "budget": "number (optional)",
    "duration": "number (optional)",
    "preferences": "string (optional)"
  }
  ```

- **POST /api/chat**: Chat with AI assistant
  ```json
  {
    "message": "string",
    "context": "object (optional)"
  }
  ```

- **POST /api/optimize-budget**: Optimize itinerary budget
  ```json
  {
    "itinerary": "object",
    "targetBudget": "number"
  }
  ```

- **POST /api/weather**: Get weather data
  ```json
  {
    "destination": "string"
  }
  ```

- **POST /api/exchange-rate**: Get currency exchange rates
  ```json
  {
    "from": "string",
    "to": "string"
  }
  ```

- **GET /api/health**: Health check endpoint

## 🎨 Technologies Used

### Frontend
- **React 18**: Modern UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Radix UI**: Accessible component primitives

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web application framework
- **OpenAI API**: GPT-4 for AI-powered features
- **Axios**: HTTP client for external APIs

### APIs & Services
- **OpenAI GPT-4**: Natural language processing and itinerary generation
- **OpenWeatherMap** (optional): Real-time weather data
- **Exchange Rate API** (optional): Currency conversion

## 🔐 Security & Best Practices

- **API Key Security**: Never commit `.env` file to version control
- **Environment Variables**: All sensitive data stored in `.env`
- **CORS**: Configured for local development
- **Error Handling**: Comprehensive error handling on both frontend and backend
- **Input Validation**: All user inputs validated before processing

## 🚨 Troubleshooting

### Common Issues

**1. "OPENAI_API_KEY not set" warning**
- Make sure you've created a `.env` file
- Verify your API key is correctly copied
- Restart the server after adding the key

**2. API requests failing**
- Check your OpenAI API key is valid
- Ensure you have API credits available
- Verify your internet connection

**3. Frontend not connecting to backend**
- Ensure backend is running on port 3001
- Check Vite proxy configuration in `vite.config.js`
- Clear browser cache and reload

**4. Build errors**
- Delete `node_modules` and run `npm install` again
- Ensure Node.js version is 16 or higher
- Check for any missing dependencies

## 💡 Tips for Best Results

1. **Be Specific**: More detailed prompts generate better itineraries
   - Good: "7-day cultural trip to Japan, visiting Tokyo and Kyoto, interested in temples, traditional food, and anime culture, budget $3000"
   - Less Good: "Trip to Japan"

2. **Set Realistic Budgets**: Include all costs (flights, accommodation, food, activities)

3. **Mention Preferences**: Dietary restrictions, accessibility needs, interests

4. **Use the Chat Assistant**: Ask follow-up questions to refine your itinerary

5. **Save Your Itineraries**: Download as JSON for future reference

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs!

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- **OpenAI** for GPT-4 API
- **React** and **Vite** teams for excellent tools
- **Tailwind CSS** for beautiful styling utilities
- **Lucide** for comprehensive icon library

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review OpenAI API documentation
3. Ensure all dependencies are correctly installed

---

**Built with ❤️ using AI technology to make travel planning effortless and enjoyable!**

🌟 **Start planning your dream trip today!** 🌟
>>>>>>> f7195a6 (Initial commit)
