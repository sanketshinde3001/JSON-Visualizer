export function validateAndParseJSON(jsonString) {
  if (!jsonString || jsonString.trim() === '') {
    return {
      isValid: false,
      error: 'JSON input is empty. Please enter valid JSON data.',
      data: null
    };
  }

  try {
    const parsed = JSON.parse(jsonString);
    return {
      isValid: true,
      error: null,
      data: parsed
    };
  } catch (error) {
    let errorMessage = 'Invalid JSON: ';
    
    if (error instanceof SyntaxError) {
      const message = error.message;
      const match = message.match(/position (\d+)/);
      
      if (match) {
        const position = parseInt(match[1]);
        const lines = jsonString.substring(0, position).split('\n');
        const lineNumber = lines.length;
        const columnNumber = lines[lines.length - 1].length + 1;
        
        errorMessage += `Syntax error at line ${lineNumber}, column ${columnNumber}. ${message}`;
      } else {
        errorMessage += message;
      }
    } else {
      errorMessage += error.message;
    }

    return {
      isValid: false,
      error: errorMessage,
      data: null
    };
  }
}

export function formatJSON(data) {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    return null;
  }
}
