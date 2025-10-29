'use client';

import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import JsonInput from '@/components/JsonInput';
import TreePanel from '@/components/TreePanel';
import { validateAndParseJSON } from '@/utils/jsonValidator';

export default function Home() {
  const [jsonInput, setJsonInput] = useState('');
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = () => {
    const result = validateAndParseJSON(jsonInput);
    
    if (result.isValid) {
      setJsonData(result.data);
      setError(null);
    } else {
      setJsonData(null);
      setError(result.error);
    }
  };

  const handleClear = () => {
    setJsonInput('');
    setJsonData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="h-screen flex flex-col lg:flex-row">
        <div className="w-full lg:w-2/5 h-1/2 lg:h-full shadow-lg">
          <JsonInput 
            value={jsonInput}
            onChange={setJsonInput}
            onGenerate={handleGenerate}
            onClear={handleClear}
            error={error}
          />
        </div>

        <div className="w-full lg:w-3/5 h-1/2 lg:h-full">
          <TreePanel jsonData={jsonData} />
        </div>
      </div>
    </div>
  );
}
