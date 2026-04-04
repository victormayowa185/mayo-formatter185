export interface ValidationResult {
  isValid: boolean;
  data: any | null;
  error: string | null;
}

export const validateJSON = (text: string): ValidationResult => {
  if (!text.trim()) {
    return { isValid: false, data: null, error: "Input is empty" };
  }
  
  try {
    const parsed = JSON.parse(text);
    return { isValid: true, data: parsed, error: null };
  } catch (error: any) {
    return { 
      isValid: false, 
      data: null, 
      error: error.message 
    };
  }
};

export const formatJSON = (text: string): string => {
  const result = validateJSON(text);
  
  if (!result.isValid) {
    return result.error || "Invalid JSON";
  }
  
  try {
    return JSON.stringify(result.data, null, 2);
  } catch (error: any) {
    return `Formatting error: ${error.message}`;
  }
};

export const minifyJSON = (text: string): string => {
  const result = validateJSON(text);
  
  if (!result.isValid) {
    return result.error || "Invalid JSON";
  }
  
  try {
    return JSON.stringify(result.data);
  } catch (error: any) {
    return `Minify error: ${error.message}`;
  }
};

export const sampleJSON = () => {
  return JSON.stringify({
    name: "JSON Formatter",
    version: "1.0.0",
    features: ["validate", "format", "minify", "copy"],
    author: {
      name: "Your Name",
      email: "your@email.com",
      active: true
    },
    metadata: {
      created: "2024-01-01",
      tags: ["tool", "developer", "json"]
    }
  }, null, 2);
};