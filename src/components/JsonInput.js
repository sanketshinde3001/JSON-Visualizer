'use client';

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
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          JSON Tree Visualizer
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Paste your JSON data below
        </p>
      </div>

      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={sampleJson}
          className="flex-1 w-full p-4 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100
                     font-mono text-sm resize-none focus:outline-none focus:ring-2 
                     focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent
                     placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />
        
        {error && (
          <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400 font-medium wrap-break-word">
              {error}
            </p>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-3">
          <button
            onClick={onGenerate}
            className="flex-1 py-3 px-6 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 
                       dark:hover:bg-blue-600 text-white font-medium rounded-lg 
                       transition-colors shadow-sm hover:shadow-md focus:outline-none 
                       focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 
                       dark:focus:ring-offset-gray-800"
          >
            Generate Tree
          </button>
          
          <button
            onClick={onClear}
            className="py-3 px-6 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 
                       dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 
                       font-medium rounded-lg transition-colors shadow-sm hover:shadow-md
                       focus:outline-none focus:ring-2 focus:ring-gray-500 
                       focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
