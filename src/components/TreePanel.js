export default function TreePanel() {
  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Tree Visualization
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Your tree will appear here
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <svg 
            className="w-24 h-24 mx-auto text-gray-300 dark:text-gray-600 mb-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" 
            />
          </svg>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Enter JSON data and click Generate Tree
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            The tree visualization will be displayed here
          </p>
        </div>
      </div>
    </div>
  );
}
