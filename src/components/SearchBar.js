'use client';

import { Search, X, CheckCircle, AlertTriangle } from 'lucide-react';

export default function SearchBar({ onSearch, onClear, searchQuery, setSearchQuery, searchMessage }) {
  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    if (onClear) {
      onClear();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search path... (e.g., user.name)"
          className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border-2 border-gray-300 dark:border-gray-600 
                     bg-white dark:bg-black text-gray-900 dark:text-white
                     text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 
                     dark:focus:ring-white focus:border-transparent
                     placeholder:text-gray-400 dark:placeholder:text-gray-500
                     transition-all duration-200"
        />
        
        <div className="flex gap-2">
          <button
            onClick={handleSearch}
            className="flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 bg-gray-900 hover:bg-gray-800 
                       dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-semibold rounded-lg 
                       transition-all duration-200 shadow-md hover:shadow-lg 
                       focus:outline-none focus:ring-2 focus:ring-gray-900 
                       focus:ring-offset-2 dark:focus:ring-white
                       dark:focus:ring-offset-black
                       active:scale-95 hover:scale-[1.02] text-xs sm:text-sm"
          >
            <span className="flex items-center justify-center gap-1.5">
              <Search className="w-4 h-4" />
              Search
            </span>
          </button>
          
          <button
            onClick={handleClear}
            className="flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-2.5 bg-white dark:bg-gray-800 
                       border-2 border-gray-300 dark:border-gray-600
                       hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white 
                       font-semibold rounded-lg transition-all duration-200 
                       shadow-md hover:shadow-lg focus:outline-none 
                       focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 
                       dark:focus:ring-white dark:focus:ring-offset-black active:scale-95 hover:scale-[1.02]
                       text-xs sm:text-sm"
          >
            <span className="flex items-center justify-center gap-1.5">
              <X className="w-4 h-4" />
              Clear
            </span>
          </button>
        </div>
      </div>
      
      {searchMessage && (
        <div className={`mt-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium animate-fade-in flex items-center gap-2 ${
          searchMessage === 'Match found' 
            ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-green-400 border-2 border-gray-200 dark:border-green-700'
            : 'bg-white dark:bg-gray-900 text-gray-900 dark:text-amber-400 border-2 border-gray-200 dark:border-amber-700'
        }`}>
          {searchMessage === 'Match found' ? (
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          )}
          <span className="break-words">{searchMessage}</span>
        </div>
      )}
    </div>
  );
}
