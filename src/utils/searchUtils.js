export function parseSearchPath(searchQuery) {
  if (!searchQuery || searchQuery.trim() === '') {
    return [];
  }

  const normalized = searchQuery.trim();
  
  // Split by dots, but keep bracket notation intact
  // e.g., "employees[0].id" -> ["employees", "[0]", "id"]
  const parts = [];
  let current = '';
  let inBracket = false;

  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i];

    if (char === '[') {
      if (current) {
        parts.push(current);
        current = '';
      }
      current = '[';
      inBracket = true;
    } else if (char === ']') {
      current += ']';
      parts.push(current);
      current = '';
      inBracket = false;
    } else if (char === '.' && !inBracket) {
      if (current) {
        parts.push(current);
        current = '';
      }
    } else if (char !== ' ') {
      current += char;
    }
  }

  if (current) {
    parts.push(current);
  }

  return parts;
}

export function findNodeByPath(nodes, searchPath) {
  if (!nodes || nodes.length === 0 || !searchPath || searchPath.length === 0) {
    return null;
  }

  // Convert search path array to string format matching our tree paths
  // e.g., ["employees", "[0]", "id"] -> "employees[0].id"
  let pathString = '';
  for (let i = 0; i < searchPath.length; i++) {
    const part = searchPath[i];
    if (part.startsWith('[')) {
      // Array index: append directly
      pathString += part;
    } else if (i === 0) {
      // First part: no dot
      pathString = part;
    } else if (searchPath[i - 1].endsWith(']')) {
      // Previous was array index: add dot before property
      pathString += '.' + part;
    } else {
      // Regular property: add dot
      pathString += '.' + part;
    }
  }
  
  console.log('Searching for path:', pathString);
  console.log('Search path parts:', searchPath);
  console.log('Available paths:', nodes.map(n => `${n.id}: ${n.data.path}`));
  
  // First try exact match
  for (const node of nodes) {
    if (node.data.path === pathString) {
      console.log('Found exact match:', node.data.path, 'Node ID:', node.id);
      return node.id;
    }
  }
  
  // Then try case-insensitive match
  const lowerPathString = pathString.toLowerCase();
  for (const node of nodes) {
    const nodePath = node.data.path || '';
    if (nodePath.toLowerCase() === lowerPathString) {
      console.log('Found case-insensitive match:', node.data.path, 'Node ID:', node.id);
      return node.id;
    }
  }

  console.log('No exact match found for:', pathString);
  return null;
}

export function searchNodes(nodes, query) {
  if (!query || query.trim() === '') {
    return { found: false, nodeId: null, message: '' };
  }

  const searchPath = parseSearchPath(query);
  const nodeId = findNodeByPath(nodes, searchPath);

  if (nodeId) {
    return {
      found: true,
      nodeId: nodeId,
      message: 'Match found'
    };
  } else {
    return {
      found: false,
      nodeId: null,
      message: 'No match found'
    };
  }
}
