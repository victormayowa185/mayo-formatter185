import { useState } from 'react';
import { Toolbar } from './components/Toolbar/Toolbar';
import { JsonInput } from './components/JsonInput/JsonInput';
import { JsonOutput } from './components/JsonOutput/JsonOutput';
import { useJsonFormatter } from './hooks/useJsonFormatter';

function App() {
  const {
    input,
    output,
    error,
    handleFormat,
    handleMinify,
    handleClear,
    handleSample,
    handleInputChange
  } = useJsonFormatter();

  const [copyMessage, setCopyMessage] = useState('');

  const handleCopy = async () => {
    if (output) {
      try {
        await navigator.clipboard.writeText(output);
        setCopyMessage('✓ Copied!');
        setTimeout(() => setCopyMessage(''), 2000);
      } catch (err) {
        setCopyMessage('Failed to copy');
        setTimeout(() => setCopyMessage(''), 2000);
      }
    }
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <Toolbar
        onFormat={handleFormat}
        onMinify={handleMinify}
        onClear={handleClear}
        onSample={handleSample}
        onCopy={handleCopy}
        hasOutput={output !== ''}
      />
      
      {copyMessage && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#28a745',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          zIndex: 1000
        }}>
          {copyMessage}
        </div>
      )}
      
      <div style={{ 
        display: 'flex', 
        flex: 1, 
        overflow: 'hidden',
        gap: '1px',
        backgroundColor: '#ddd'
      }}>
        <div style={{ flex: 1, backgroundColor: 'white' }}>
          <JsonInput value={input} onChange={handleInputChange} />
        </div>
        <div style={{ flex: 1, backgroundColor: 'white' }}>
          <JsonOutput output={output} error={error} />
        </div>
      </div>
    </div>
  );
}

export default App;