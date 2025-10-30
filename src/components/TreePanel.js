'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  Panel,
  getNodesBounds,
  getViewportForBounds,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { generateTreeData, getLayoutedElements } from '@/utils/treeGenerator';
import { nodeTypes } from './CustomNodes';
import SearchBar from './SearchBar';
import { searchNodes } from '@/utils/searchUtils';
import { toPng } from 'html-to-image';
import { Loader2, Folder, ZoomIn, ZoomOut, Maximize2, Download, Info } from 'lucide-react';

export default function TreePanel({ jsonData }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMessage, setSearchMessage] = useState('');
  const [highlightedNodeId, setHighlightedNodeId] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    if (jsonData) {
      setIsGenerating(true);
      setTimeout(() => {
        const { nodes: rawNodes, edges: rawEdges } = generateTreeData(jsonData);
        const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
          rawNodes,
          rawEdges
        );
        setNodes(layoutedNodes);
        setEdges(layoutedEdges);
        setHighlightedNodeId(null);
        setSearchMessage('');
        setIsGenerating(false);
      }, 300);
    } else {
      setNodes([]);
      setEdges([]);
      setHighlightedNodeId(null);
      setSearchMessage('');
      setIsGenerating(false);
    }
  }, [jsonData, setNodes, setEdges]);

  const handleSearch = (query) => {
    if (!query || query.trim() === '') {
      setSearchMessage('');
      setHighlightedNodeId(null);
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          data: { ...node.data, highlighted: false }
        }))
      );
      return;
    }

    const result = searchNodes(nodes, query);
    setSearchMessage(result.message);

    if (result.found) {
      setHighlightedNodeId(result.nodeId);
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          data: { 
            ...node.data, 
            highlighted: node.id === result.nodeId 
          }
        }))
      );
    } else {
      setHighlightedNodeId(null);
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          data: { ...node.data, highlighted: false }
        }))
      );
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    setSearchMessage('');
    setHighlightedNodeId(null);
    setNodes((nds) =>
      nds.map((node) => ({
        ...node,
        data: { ...node.data, highlighted: false }
      }))
    );
  };

  const handleNodeClick = useCallback((event, node) => {
    if (node.data.path) {
      navigator.clipboard.writeText(node.data.path).then(() => {
        setCopyMessage(`Copied: ${node.data.path}`);
        setTimeout(() => setCopyMessage(''), 3000);
      }).catch(() => {
        setCopyMessage('Failed to copy path');
        setTimeout(() => setCopyMessage(''), 3000);
      });
    }
  }, []);

  const hasData = nodes.length > 0;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-black">
      {/* Header Section */}
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-black shadow-sm">
        <div className="p-4 sm:p-6 pb-3 sm:pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Tree Visualization
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1">
            {hasData ? `Displaying ${nodes.length} nodes` : 'Your tree will appear here'}
          </p>
        </div>
        
        {hasData && (
          <div className="px-4 sm:px-6 pb-4">
            <SearchBar
              onSearch={handleSearch}
              onClear={handleClear}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              searchMessage={searchMessage}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative">
        {copyMessage && (
          <div className="absolute top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-50 
                          bg-gray-900 dark:bg-gray-800 text-white px-3 sm:px-4 py-2 
                          rounded-lg shadow-xl animate-fade-in text-xs sm:text-sm font-medium">
            {copyMessage}
          </div>
        )}
        
        {isGenerating ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-6">
              <Loader2 className="inline-block animate-spin h-12 w-12 sm:h-16 sm:w-16 text-gray-900 dark:text-white mb-4" />
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base font-medium">
                Generating tree...
              </p>
            </div>
          </div>
        ) : hasData ? (
          <ReactFlowProvider>
            <TreeVisualization 
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              highlightedNodeId={highlightedNodeId}
              onNodeClick={handleNodeClick}
            />
          </ReactFlowProvider>
        ) : (
          <div className="flex items-center justify-center h-full p-4 sm:p-6">
            <div className="text-center max-w-md">
              <div className="bg-white dark:bg-black 
                              rounded-2xl p-8 sm:p-12 shadow-lg border border-gray-200 dark:border-gray-700">
                <Folder className="w-16 h-16 sm:w-24 sm:h-24 mx-auto text-gray-700 dark:text-white mb-4" />
                <p className="text-gray-900 dark:text-white text-base sm:text-lg font-semibold mb-2">
                  Ready to Visualize
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                  Enter JSON data and click <span className="font-semibold">Generate Tree</span> to see your data structure
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TreeVisualization({ nodes, edges, onNodesChange, onEdgesChange, highlightedNodeId, onNodeClick }) {
  const reactFlowInstance = useReactFlow();
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    if (highlightedNodeId && reactFlowInstance) {
      const node = nodes.find(n => n.id === highlightedNodeId);
      if (node) {
        reactFlowInstance.setCenter(node.position.x + 90, node.position.y + 35, {
          zoom: 1.2,
          duration: 800
        });
      }
    }
  }, [highlightedNodeId, nodes, reactFlowInstance]);

  const handleDownloadImage = useCallback(() => {
    // Calculate bounds of all nodes with generous padding
    const nodesBounds = getNodesBounds(nodes);
    const padding = 100;
    
    const imageWidth = nodesBounds.width + padding * 2;
    const imageHeight = nodesBounds.height + padding * 2;

    const transform = getViewportForBounds(
      nodesBounds,
      imageWidth,
      imageHeight,
      0.5,
      2,
      padding / imageWidth // padding as ratio
    );

    // Apply the transform to show all nodes
    reactFlowInstance.setViewport(transform, { duration: 0 });

    // Wait for render then capture
    setTimeout(() => {
      const reactFlowWrapper = document.querySelector('.react-flow__renderer');
      if (reactFlowWrapper) {
        toPng(reactFlowWrapper, {
          backgroundColor: '#ffffff',
          cacheBust: true,
          pixelRatio: 2,
          width: imageWidth,
          height: imageHeight,
        })
          .then((dataUrl) => {
            const link = document.createElement('a');
            link.download = 'json-tree-visualization.png';
            link.href = dataUrl;
            link.click();
          })
          .catch((err) => {
            console.error('Failed to download image:', err);
          });
      }
    }, 100);
  }, [nodes, reactFlowInstance]);

  const handleZoomIn = useCallback(() => {
    reactFlowInstance.zoomIn({ duration: 300 });
  }, [reactFlowInstance]);

  const handleZoomOut = useCallback(() => {
    reactFlowInstance.zoomOut({ duration: 300 });
  }, [reactFlowInstance]);

  const handleFitView = useCallback(() => {
    reactFlowInstance.fitView({ duration: 300, padding: 0.2 });
  }, [reactFlowInstance]);

  const handleNodeMouseEnter = useCallback((event, node) => {
    setHoveredNode(node);
  }, []);

  const handleNodeMouseLeave = useCallback(() => {
    setHoveredNode(null);
  }, []);

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={2}
        panOnDrag={true}
        panOnScroll={false}
        zoomOnScroll={true}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: false,
          style: { stroke: '#94a3b8', strokeWidth: 2 }
        }}
        className="bg-gray-50 dark:bg-black"
      >
        <Background 
          color="#94a3b8" 
          gap={16} 
          size={1}
          className="dark:opacity-20"
        />
        <MiniMap 
          nodeColor={(node) => {
            if (node.data?.highlighted) return '#facc15';
            if (node.type === 'object') return '#14b8a6';
            if (node.type === 'array') return '#06b6d4';
            return '#9ca3af';
          }}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg"
          maskColor="rgba(0, 0, 0, 0.1)"
        />
        
        <Panel position="top-right" className="flex flex-row sm:flex-col gap-1.5 sm:gap-2 m-2 sm:m-4">
          <button
            onClick={handleZoomIn}
            className="p-1.5 sm:p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 
                     rounded-lg shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 
                     transition-all duration-200 hover:scale-105 active:scale-95"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-white" />
          </button>
          
          <button
            onClick={handleZoomOut}
            className="p-1.5 sm:p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 
                     rounded-lg shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 
                     transition-all duration-200 hover:scale-105 active:scale-95"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-white" />
          </button>
          
          <button
            onClick={handleFitView}
            className="p-1.5 sm:p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 
                     rounded-lg shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 
                     transition-all duration-200 hover:scale-105 active:scale-95"
            title="Fit View"
          >
            <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-white" />
          </button>
          
          <button
            onClick={handleDownloadImage}
            className="p-1.5 sm:p-2 bg-gray-900 dark:bg-gray-800 border border-gray-900 dark:border-gray-600 
                     rounded-lg shadow-lg hover:bg-gray-800 dark:hover:bg-gray-700 
                     transition-all duration-200 hover:scale-105 active:scale-95 text-white"
            title="Download as PNG"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </Panel>
      </ReactFlow>

      {hoveredNode && (
        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-auto 
                        bg-white dark:bg-gray-900 border-2 border-gray-200 
                        dark:border-gray-600 rounded-xl shadow-2xl p-3 sm:p-4 max-w-full sm:max-w-md z-50 
                        animate-fade-in">
          <div className="text-xs sm:text-sm">
            <div className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Node Information
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-0">
                <span className="text-gray-500 dark:text-gray-300 font-semibold sm:w-16">Path:</span>
                <span className="font-mono text-xs text-gray-900 dark:text-white break-all">
                  {hoveredNode.data.path || 'root'}
                </span>
              </div>
              {hoveredNode.data.value !== undefined && (
                <div className="flex flex-col sm:flex-row gap-1 sm:gap-0">
                  <span className="text-gray-500 dark:text-gray-300 font-semibold sm:w-16">Value:</span>
                  <span className="font-mono text-xs text-gray-900 dark:text-white break-all">
                    {String(hoveredNode.data.value)}
                  </span>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-0">
                <span className="text-gray-500 dark:text-gray-300 font-semibold sm:w-16">Type:</span>
                <span className="text-gray-900 dark:text-white capitalize text-xs font-medium">
                  {hoveredNode.type}
                </span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
              <p className="text-xs text-gray-500 dark:text-gray-300 italic flex items-center gap-1">
                <Info className="w-3 h-3" />
                Click node to copy path
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
