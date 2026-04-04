import { useState } from 'react';
import { formatJSON, minifyJSON, sampleJSON } from '../utils/jsonHelpers';

export const useJsonFormatter = () => {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [mode, setMode] = useState<'format' | 'minify'>('format');

  const processJSON = (type: 'format' | 'minify') => {
    if (!input.trim()) {
      setError('Please enter some JSON to process');
      setOutput('');
      return;
    }

    setMode(type);
    
    let result: string;
    if (type === 'format') {
      result = formatJSON(input);
    } else {
      result = minifyJSON(input);
    }

    // Check if result is an error message
    if (result.includes('error') || result.includes('Invalid')) {
      setError(result);
      setOutput('');
    } else {
      setOutput(result);
      setError('');
    }
  };

  const handleFormat = () => {
    processJSON('format');
  };

  const handleMinify = () => {
    processJSON('minify');
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  const handleSample = () => {
    setInput(sampleJSON());
    setOutput('');
    setError('');
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput('');
    setError('');
  };

  return {
    input,
    output,
    error,
    mode,
    handleFormat,
    handleMinify,
    handleClear,
    handleSample,
    handleInputChange
  };
};