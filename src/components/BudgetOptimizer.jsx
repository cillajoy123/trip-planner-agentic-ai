import React, { useState } from 'react';
import { DollarSign, Loader2, TrendingDown, X } from 'lucide-react';
import { optimizeBudget } from '../services/api';

const BudgetOptimizer = ({ itinerary, onClose }) => {
  const [targetBudget, setTargetBudget] = useState(itinerary.totalBudget || 0);
  const [loading, setLoading] = useState(false);
  const [optimized, setOptimized] = useState(null);
  const [error, setError] = useState('');

  const handleOptimize = async () => {
    setError('');
    setLoading(true);

    try {
      const response = await optimizeBudget(itinerary, targetBudget);
      
      if (response.success) {
        setOptimized(response.optimized);
      } else {
        setError('Failed to optimize budget. Please try again.');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'An error occurred while optimizing budget.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <TrendingDown className="w-6 h-6 text-blue-500" />
          Budget Optimizer
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Target Budget (USD)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={targetBudget}
              onChange={(e) => setTargetBudget(parseFloat(e.target.value))}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your target budget"
            />
            <button
              onClick={handleOptimize}
              disabled={loading || !targetBudget}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <DollarSign className="w-5 h-5" />
                  Optimize
                </>
              )}
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Current budget: ${itinerary.totalBudget?.toLocaleString() || 'N/A'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {optimized && (
          <div className="mt-6 space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">
                ✅ Budget Optimization Complete!
              </h4>
              <p className="text-sm text-green-700">
                {optimized.summary || 'Your itinerary has been optimized to fit your target budget.'}
              </p>
            </div>

            {optimized.suggestions && optimized.suggestions.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Optimization Suggestions:</h4>
                <div className="space-y-2">
                  {optimized.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm text-gray-700">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {optimized.newBudget && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700">Optimized Total:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ${optimized.newBudget.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  Savings: ${(itinerary.totalBudget - optimized.newBudget).toLocaleString()}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetOptimizer;
