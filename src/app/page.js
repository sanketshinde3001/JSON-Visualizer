'use client';

import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import JsonInput from '@/components/JsonInput';
import TreePanel from '@/components/TreePanel';
import { validateAndParseJSON } from '@/utils/jsonValidator';

const defaultJSON = `{
  "company": "Tech Corp",
  "employees": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "role": "Software Engineer",
      "department": "Engineering",
      "skills": ["JavaScript", "React", "Node.js"],
      "active": true
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "role": "Product Manager",
      "department": "Product",
      "contact": {
        "email": "bob@techcorp.com",
        "phone": "+1-555-0123"
      },
      "active": true
    }
  ],
  "locations": [
    {
      "city": "San Francisco",
      "country": "USA",
      "headquarters": true
    },
    {
      "city": "London",
      "country": "UK",
      "headquarters": false
    }
  ],
  "metadata": {
    "founded": 2020,
    "revenue": 5000000,
    "public": false
  }
}`;

export default function Home() {
  const [jsonInput, setJsonInput] = useState(defaultJSON);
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
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-black dark:to-black">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="h-screen flex flex-col lg:flex-row">
        <div className="w-full lg:w-2/5 h-1/2 lg:h-full">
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
