'use client';

import { useState } from 'react';

export default function JsonInput({ onGenerate }) {
  const [jsonInput, setJsonInput] = useState('');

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

  const handleGenerate = () => {
    if (onGenerate) {
      onGenerate(jsonInput);
    }
  };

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

      <div className="flex-1 p-6 flex flex-col">
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder={sampleJson}
          className="flex-1 w-full p-4 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100
                     font-mono text-sm resize-none focus:outline-none focus:ring-2 
                     focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent
                     placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />
      </div>

      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleGenerate}
          className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 
                     dark:hover:bg-blue-600 text-white font-medium rounded-lg 
                     transition-colors shadow-sm hover:shadow-md"
        >
          Generate Tree
        </button>
      </div>
    </div>
  );
}
