import dagre from 'dagre';

export function getNodeType(value) {
  if (value === null) return 'primitive';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object') return 'object';
  return 'primitive';
}

export function generateTreeData(data) {
  const nodes = [];
  const edges = [];
  let nodeId = 0;

  function traverse(value, key = 'root', parentId = null, depth = 0, path = '') {
    const currentId = `node-${nodeId++}`;
    const nodeType = getNodeType(value);

    let label = '';
    let displayValue = '';
    let currentPath = path;

    if (key === 'root') {
      currentPath = 'root';
      label = key;
      displayValue = nodeType === 'object' ? 'Object' : nodeType === 'array' ? `Array[${value.length}]` : String(value);
    } else {
      label = key;
      
      // determine display value by type
      if (nodeType === 'object') {
        displayValue = 'Object';
      } else if (nodeType === 'array') {
        displayValue = `Array[${value.length}]`;
      } else {
        displayValue = value === null ? 'null' : String(value);
      }

      if (key.startsWith('[')) {
        currentPath = `${path}${key}`;
      } else if (path === '' || path === 'root') {
        currentPath = key;
      } else if (path.endsWith(']')) {
        currentPath = `${path}.${key}`;
      } else {
        currentPath = `${path}.${key}`;
      }
    }

    nodes.push({
      id: currentId,
      type: nodeType,
      data: { 
        label, 
        value: displayValue,
        fullValue: value,
        path: currentPath
      },
      position: { x: 0, y: 0 }
    });

    if (parentId !== null) {
      edges.push({
        id: `edge-${parentId}-${currentId}`,
        source: parentId,
        target: currentId,
        type: 'smoothstep',
        animated: false
      });
    }

    if (nodeType === 'object') {
      Object.entries(value).forEach(([childKey, childValue]) => {
        traverse(childValue, childKey, currentId, depth + 1, currentPath);
      });
    } else if (nodeType === 'array') {
      value.forEach((childValue, index) => {
        traverse(childValue, `[${index}]`, currentId, depth + 1, currentPath);
      });
    }

    return currentId;
  }

  traverse(data);
  return { nodes, edges };
}

export function getLayoutedElements(nodes, edges) {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  const nodeWidth = 180;
  const nodeHeight = 70;

  dagreGraph.setGraph({ 
    rankdir: 'TB',
    nodesep: 50,
    ranksep: 100,
    marginx: 50,
    marginy: 50
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}
