'use client';

import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import JsonInput from '@/components/JsonInput';
import TreePanel from '@/components/TreePanel';

export default function Home() {
  const [jsonData, setJsonData] = useState(null);

  const handleGenerate = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      setJsonData(parsed);
    } catch (error) {
      console.error('Invalid JSON:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="h-screen flex flex-col lg:flex-row">
        <div className="w-full lg:w-2/5 h-1/2 lg:h-full shadow-lg">
          <JsonInput onGenerate={handleGenerate} />
        </div>

        <div className="w-full lg:w-3/5 h-1/2 lg:h-full">
          <TreePanel jsonData={jsonData} />
        </div>
      </div>
    </div>
  );
}
