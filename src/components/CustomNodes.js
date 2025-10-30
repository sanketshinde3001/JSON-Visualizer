'use client';

import { Handle, Position } from '@xyflow/react';

export function ObjectNode({ data, selected }) {
  const isHighlighted = data.highlighted;
  const baseClasses = "px-4 py-3 shadow-lg rounded-lg border-2 min-w-40 transition-all duration-300 cursor-pointer hover:shadow-xl";
  const highlightClasses = isHighlighted 
    ? "border-yellow-400 dark:border-yellow-300 bg-yellow-100 dark:bg-yellow-500/40 ring-4 ring-yellow-300 dark:ring-yellow-400/50 scale-110" 
    : "border-teal-400 dark:border-gray-400 bg-teal-50 dark:bg-gray-900 hover:scale-105 hover:border-teal-500 dark:hover:border-gray-300";
  
  return (
    <div className={`${baseClasses} ${highlightClasses}`}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-teal-500!"
      />
      <div className="flex flex-col">
        <div className={`text-xs font-semibold mb-1 ${isHighlighted ? 'text-yellow-700 dark:text-yellow-300' : 'text-teal-600 dark:text-gray-300'}`}>
          OBJECT
        </div>
        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
          {data.label}
        </div>
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-teal-500!"
      />
    </div>
  );
}

export function ArrayNode({ data, selected }) {
  const isHighlighted = data.highlighted;
  const baseClasses = "px-4 py-3 shadow-lg rounded-lg border-2 min-w-40 transition-all duration-300 cursor-pointer hover:shadow-xl";
  const highlightClasses = isHighlighted 
    ? "border-yellow-400 dark:border-yellow-300 bg-yellow-100 dark:bg-yellow-500/40 ring-4 ring-yellow-300 dark:ring-yellow-400/50 scale-110" 
    : "border-cyan-400 dark:border-gray-400 bg-cyan-50 dark:bg-gray-900 hover:scale-105 hover:border-cyan-500 dark:hover:border-gray-300";
  
  return (
    <div className={`${baseClasses} ${highlightClasses}`}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-cyan-500!"
      />
      <div className="flex flex-col">
        <div className={`text-xs font-semibold mb-1 ${isHighlighted ? 'text-yellow-700 dark:text-yellow-300' : 'text-cyan-600 dark:text-gray-300'}`}>
          ARRAY
        </div>
        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
          {data.label}
        </div>
        <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">
          {data.value}
        </div>
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-cyan-500!"
      />
    </div>
  );
}

export function PrimitiveNode({ data, selected }) {
  const isHighlighted = data.highlighted;
  const baseClasses = "px-4 py-3 shadow-lg rounded-lg border-2 min-w-40 max-w-[200px] transition-all duration-300 cursor-pointer hover:shadow-xl";
  const highlightClasses = isHighlighted 
    ? "border-yellow-400 dark:border-yellow-300 bg-yellow-100 dark:bg-yellow-500/40 ring-4 ring-yellow-300 dark:ring-yellow-400/50 scale-110" 
    : "border-gray-400 dark:border-gray-400 bg-gray-50 dark:bg-gray-900 hover:scale-105 hover:border-gray-500 dark:hover:border-gray-300";
  
  const getValueColor = () => {
    if (data.value === 'null' || data.value === 'undefined') return 'text-gray-500';
    if (data.value === 'true' || data.value === 'false') return 'text-purple-600 dark:text-purple-400';
    if (!isNaN(data.value)) return 'text-teal-600 dark:text-gray-300';
    return 'text-gray-700 dark:text-gray-200';
  };

  return (
    <div className={`${baseClasses} ${highlightClasses}`}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-gray-500!"
      />
      <div className="flex flex-col">
        <div className={`text-xs font-semibold mb-1 ${isHighlighted ? 'text-yellow-700 dark:text-yellow-300' : 'text-gray-600 dark:text-gray-300'}`}>
          VALUE
        </div>
        <div className="text-sm font-medium text-gray-900 dark:text-white truncate mb-1">
          {data.label}
        </div>
        <div className={`text-xs font-mono ${getValueColor()} truncate`}>
          {data.value}
        </div>
      </div>
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-amber-500!"
      />
    </div>
  );
}

export const nodeTypes = {
  object: ObjectNode,
  array: ArrayNode,
  primitive: PrimitiveNode,
};
