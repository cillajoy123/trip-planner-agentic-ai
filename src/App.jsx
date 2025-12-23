import React, { useState } from 'react';
import { Plane, Sparkles } from 'lucide-react';
import TripPlanner from './components/TripPlanner';
import ItineraryView from './components/ItineraryView';
import ChatAssistant from './components/ChatAssistant';

function App() {
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleItineraryGenerated = (newItinerary) => {
    setItinerary(newItinerary);
  };

  const handleReset = () => {
    setItinerary(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  VoyagrBot
                </h1>
                <p className="text-sm text-gray-600">Your Personal Travel Assistant</p>
              </div>
            </div>
            {itinerary && (
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Plan New Trip
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!itinerary ? (
          <TripPlanner 
            onItineraryGenerated={handleItineraryGenerated}
            loading={loading}
            setLoading={setLoading}
          />
        ) : (
          <ItineraryView 
            itinerary={itinerary}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Chat Assistant - Available during trip planning */}
      {itinerary && <ChatAssistant itinerary={itinerary} />}

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-600 text-sm">
            <p>© 2025 VoyagrBot. Powered by OpenAI.</p>
            <p className="mt-1">Your intelligent companion for unforgettable journeys.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
