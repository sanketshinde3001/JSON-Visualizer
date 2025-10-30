'use client';

import { AlertCircle, Zap, Trash2 } from 'lucide-react';

export default function JsonInput({ value, onChange, onGenerate, onClear, error }) {
  const sampleJson = `{
  "name": "Root",
  "children": [
    {
      "name": "Child 1",
      "value": 100
    },
    {
      "name": "Child 2",
      "children": [
        {
          "name": "Grandchild 1",
          "value": 50
        }
      ]
    }
  ]
}`;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-black border-r border-gray-200 dark:border-gray-700 shadow-xl">
      {/* Header */}
      <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-black">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
          JSON Tree Visualizer
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2">
          Transform your JSON data into beautiful tree structures
        </p>
      </div>

      {/* Input Area */}
      <div className="flex-1 p-4 sm:p-6 flex flex-col overflow-hidden">
        <label className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 uppercase tracking-wide">
          JSON Input
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={sampleJson}
          className="flex-1 w-full p-3 sm:p-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 
                     bg-white dark:bg-gray-900 text-gray-900 dark:text-white
                     font-mono text-xs sm:text-sm resize-none focus:outline-none focus:ring-2 
                     focus:ring-gray-900 dark:focus:ring-white focus:border-transparent
                     placeholder:text-gray-400 dark:placeholder:text-gray-500
                     shadow-inner transition-all duration-200 hover:border-gray-400 dark:hover:border-gray-500"
        />
        
        {error && (
          <div className="mt-3 p-3 sm:p-4 bg-white dark:bg-gray-900 border-l-4 border-gray-900 dark:border-red-500 rounded-r-xl shadow-md animate-fade-in">
            <div className="flex items-start gap-2 sm:gap-3">
              <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900 dark:text-red-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-red-400 mb-1">
                  Invalid JSON
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-red-300 break-words">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-black">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onGenerate}
            className="flex-1 py-3 sm:py-3.5 px-6 bg-gray-900 
                       hover:bg-gray-800 dark:bg-gray-800
                       dark:hover:bg-gray-700 text-white font-semibold 
                       rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl 
                       focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 
                       dark:focus:ring-white dark:focus:ring-offset-black active:scale-95 hover:scale-[1.02]
                       text-sm sm:text-base"
          >
            <span className="flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              Generate Tree
            </span>
          </button>
          
          <button
            onClick={onClear}
            className="py-3 sm:py-3.5 px-6 bg-white dark:bg-gray-900 border-2 border-gray-300 
                       dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 
                       text-gray-900 dark:text-white font-semibold rounded-xl 
                       transition-all duration-200 shadow-md hover:shadow-lg 
                       focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 
                       dark:focus:ring-white dark:focus:ring-offset-black active:scale-95 hover:scale-[1.02]
                       text-sm sm:text-base"
          >
            <span className="flex items-center justify-center gap-2">
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
              Clear
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
