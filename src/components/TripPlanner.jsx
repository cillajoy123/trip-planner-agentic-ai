import React, { useState } from 'react';
import { Sparkles, DollarSign, Calendar, Heart, Loader2, MapPin } from 'lucide-react';
import { generateItinerary } from '../services/api';

const TripPlanner = ({ onItineraryGenerated, loading, setLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [budget, setBudget] = useState('');
  const [duration, setDuration] = useState('');
  const [preferences, setPreferences] = useState('');
  const [error, setError] = useState('');

  const examplePrompts = [
    "Plan a romantic 5-day trip to Paris for two people with a budget of $3000",
    "I want to explore Tokyo for a week, love anime and traditional culture, budget $2500",
    "Family vacation to Orlando with kids, 7 days, theme parks and relaxation, $5000 budget",
    "Backpacking adventure through Southeast Asia for 2 weeks, budget-friendly",
    "Luxury beach getaway in Maldives for 5 days, honeymoon, unlimited budget"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await generateItinerary({
        prompt,
        budget: budget ? parseFloat(budget) : null,
        duration: duration ? parseInt(duration) : null,
        preferences
      });

      if (response.success) {
        onItineraryGenerated(response.itinerary);
      } else {
        setError('Failed to generate itinerary. Please try again.');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'An error occurred. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExampleClick = (example) => {
    setPrompt(example);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-block mb-4">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Where would you like to go?
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Describe your dream trip in natural language, and our AI will create a personalized, 
          budget-conscious itinerary with real-time recommendations.
        </p>
      </div>

      {/* Main Form */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 animate-slide-up">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Prompt */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-4 h-4" />
              Describe Your Trip
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., I want a 7-day adventure in Japan, visiting Tokyo and Kyoto, interested in culture and food, budget around $3000"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
              rows="4"
              required
              disabled={loading}
            />
          </div>

          {/* Optional Details Grid */}
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <DollarSign className="w-4 h-4" />
                Budget (USD)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g., 3000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                Duration (Days)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 7"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Heart className="w-4 h-4" />
                Preferences
              </label>
              <input
                type="text"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., vegetarian"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !prompt}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Your Perfect Itinerary...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Itinerary
              </>
            )}
          </button>
        </form>
      </div>

      {/* Example Prompts */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          ✨ Try These Example Prompts
        </h3>
        <div className="space-y-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={loading}
              className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-sm text-gray-700 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {[
          {
            icon: '🤖',
            title: 'AI-Powered',
            description: 'Advanced GPT-4 technology creates personalized itineraries'
          },
          {
            icon: '💰',
            title: 'Budget-Conscious',
            description: 'Optimized recommendations that fit your budget perfectly'
          },
          {
            icon: '⚡',
            title: 'Real-Time',
            description: 'Up-to-date information and instant itinerary generation'
          }
        ].map((feature, index) => (
          <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h4 className="font-semibold text-gray-800 mb-2">{feature.title}</h4>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripPlanner;
