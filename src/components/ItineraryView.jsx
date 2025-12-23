import React, { useState } from 'react';
import { 
  MapPin, Calendar, DollarSign, Download, Share2, 
  Clock, Utensils, Hotel, Car, Package, AlertCircle,
  Sun, TrendingUp, ChevronDown, ChevronUp, Edit
} from 'lucide-react';
import BudgetOptimizer from './BudgetOptimizer';

const ItineraryView = ({ itinerary, onReset }) => {
  const [expandedDay, setExpandedDay] = useState(1);
  const [showBudgetOptimizer, setShowBudgetOptimizer] = useState(false);
  const [activeTab, setActiveTab] = useState('itinerary');

  const toggleDay = (day) => {
    setExpandedDay(expandedDay === day ? null : day);
  };

  const handleDownload = () => {
    const dataStr = JSON.stringify(itinerary, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `trip-itinerary-${itinerary.destination}.json`;
    link.click();
  };

  const handleShare = async () => {
    const shareText = `Check out my ${itinerary.duration}-day trip to ${itinerary.destination}! 🌍✈️`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Trip Itinerary',
          text: shareText,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Trip details copied to clipboard!');
    }
  };

  const tabs = [
    { id: 'itinerary', label: 'Itinerary', icon: Calendar },
    { id: 'budget', label: 'Budget', icon: DollarSign },
    { id: 'packing', label: 'Packing List', icon: Package },
    { id: 'tips', label: 'Tips & Info', icon: AlertCircle },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Card */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-2xl p-8 text-white mb-8 animate-fade-in">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-6 h-6" />
              <h2 className="text-3xl font-bold">{itinerary.destination}</h2>
            </div>
            <p className="text-blue-100 text-lg mb-4">{itinerary.overview}</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">{itinerary.duration} Days</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <DollarSign className="w-5 h-5" />
                <span className="font-semibold">
                  {itinerary.currency} {itinerary.totalBudget?.toLocaleString() || 'N/A'}
                </span>
              </div>
              {itinerary.weatherForecast && (
                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                  <Sun className="w-5 h-5" />
                  <span className="font-semibold">{itinerary.weatherForecast}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors"
              title="Download Itinerary"
            >
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={handleShare}
              className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition-colors"
              title="Share Itinerary"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-lg mb-6 p-2">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'itinerary' && (
          <div className="space-y-4">
            {itinerary.itinerary?.map((day) => (
              <div key={day.day} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleDay(day.day)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                      {day.day}
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-gray-800">{day.title}</h3>
                      {day.date && <p className="text-sm text-gray-600">{day.date}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Daily Budget</p>
                      <p className="font-bold text-blue-600">
                        ${day.dailyBudget?.toLocaleString() || 'N/A'}
                      </p>
                    </div>
                    {expandedDay === day.day ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>

                {expandedDay === day.day && (
                  <div className="px-6 pb-6 space-y-6 border-t border-gray-100">
                    {/* Activities */}
                    {day.activities && day.activities.length > 0 && (
                      <div className="pt-6">
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-blue-500" />
                          Activities
                        </h4>
                        <div className="space-y-4">
                          {day.activities.map((activity, idx) => (
                            <div key={idx} className="bg-blue-50 rounded-lg p-4">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-semibold text-blue-600">
                                      {activity.time}
                                    </span>
                                    <span className="text-gray-400">•</span>
                                    <span className="font-semibold text-gray-800">
                                      {activity.activity}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">
                                    {activity.description}
                                  </p>
                                  {activity.location && (
                                    <p className="text-sm text-gray-500 flex items-center gap-1">
                                      <MapPin className="w-4 h-4" />
                                      {activity.location}
                                    </p>
                                  )}
                                  {activity.tips && (
                                    <p className="text-sm text-blue-600 mt-2">
                                      💡 {activity.tips}
                                    </p>
                                  )}
                                </div>
                                {activity.cost > 0 && (
                                  <div className="text-right ml-4">
                                    <p className="text-lg font-bold text-gray-800">
                                      ${activity.cost}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Meals */}
                    {day.meals && (
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                          <Utensils className="w-5 h-5 text-green-500" />
                          Meals
                        </h4>
                        <div className="grid md:grid-cols-3 gap-4">
                          {['breakfast', 'lunch', 'dinner'].map((mealType) => {
                            const meal = day.meals[mealType];
                            if (!meal) return null;
                            return (
                              <div key={mealType} className="bg-green-50 rounded-lg p-4">
                                <p className="text-sm font-semibold text-green-600 uppercase mb-1">
                                  {mealType}
                                </p>
                                <p className="font-semibold text-gray-800 mb-1">{meal.name}</p>
                                <p className="text-sm text-gray-600 mb-2">{meal.location}</p>
                                <p className="text-lg font-bold text-gray-800">${meal.cost}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Accommodation */}
                    {day.accommodation && (
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                          <Hotel className="w-5 h-5 text-purple-500" />
                          Accommodation
                        </h4>
                        <div className="bg-purple-50 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-gray-800 mb-1">
                                {day.accommodation.name}
                              </p>
                              <p className="text-sm text-gray-600 mb-1">
                                {day.accommodation.type}
                              </p>
                              <p className="text-sm text-gray-500 flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {day.accommodation.location}
                              </p>
                            </div>
                            <p className="text-lg font-bold text-gray-800">
                              ${day.accommodation.cost}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Transportation */}
                    {day.transportation && (
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                          <Car className="w-5 h-5 text-orange-500" />
                          Transportation
                        </h4>
                        <div className="bg-orange-50 rounded-lg p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-gray-800 mb-1">
                                {day.transportation.type}
                              </p>
                              <p className="text-sm text-gray-600">
                                {day.transportation.details}
                              </p>
                            </div>
                            <p className="text-lg font-bold text-gray-800">
                              ${day.transportation.cost}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Budget Breakdown</h3>
                <button
                  onClick={() => setShowBudgetOptimizer(!showBudgetOptimizer)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Optimize Budget
                </button>
              </div>

              {itinerary.budgetBreakdown && (
                <div className="space-y-4">
                  {Object.entries(itinerary.budgetBreakdown).map(([category, amount]) => {
                    const percentage = (amount / itinerary.totalBudget) * 100;
                    const icons = {
                      accommodation: Hotel,
                      food: Utensils,
                      activities: TrendingUp,
                      transportation: Car,
                      miscellaneous: Package,
                    };
                    const Icon = icons[category] || DollarSign;

                    return (
                      <div key={category}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Icon className="w-5 h-5 text-gray-600" />
                            <span className="font-semibold text-gray-800 capitalize">
                              {category}
                            </span>
                          </div>
                          <span className="font-bold text-gray-800">
                            ${amount?.toLocaleString() || 0}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{percentage.toFixed(1)}% of total budget</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {showBudgetOptimizer && (
              <BudgetOptimizer 
                itinerary={itinerary}
                onClose={() => setShowBudgetOptimizer(false)}
              />
            )}
          </div>
        )}

        {activeTab === 'packing' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Packing List</h3>
            {itinerary.packingList && itinerary.packingList.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-3">
                {itinerary.packingList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                    <div className="w-6 h-6 rounded border-2 border-gray-300" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No packing list available.</p>
            )}
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="space-y-6">
            {/* Travel Tips */}
            {itinerary.travelTips && itinerary.travelTips.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Travel Tips</h3>
                <div className="space-y-3">
                  {itinerary.travelTips.map((tip, idx) => (
                    <div key={idx} className="flex gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-500 font-bold">💡</span>
                      <p className="text-gray-700">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Local Customs */}
            {itinerary.localCustoms && itinerary.localCustoms.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Local Customs & Etiquette</h3>
                <div className="space-y-3">
                  {itinerary.localCustoms.map((custom, idx) => (
                    <div key={idx} className="flex gap-3 bg-purple-50 rounded-lg p-4">
                      <span className="text-purple-500 font-bold">🌍</span>
                      <p className="text-gray-700">{custom}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Emergency Contacts */}
            {itinerary.emergencyContacts && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                  Emergency Contacts
                </h3>
                <div className="space-y-3">
                  {Object.entries(itinerary.emergencyContacts).map(([type, contact]) => (
                    <div key={type} className="flex items-center justify-between bg-red-50 rounded-lg p-4">
                      <span className="font-semibold text-gray-800 capitalize">{type}</span>
                      <span className="text-gray-700">{contact}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryView;
