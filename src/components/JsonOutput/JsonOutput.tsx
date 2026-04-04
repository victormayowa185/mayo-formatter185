interface JsonOutputProps {
  output: string;
  error: string;
}

export const JsonOutput = ({ output, error }: JsonOutputProps) => {
  const hasError = error !== '';
  const hasOutput = output !== '';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        padding: '8px 16px', 
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #ddd',
        fontWeight: 'bold'
      }}>
        Output {hasError && '(Error)'}
      </div>
      
      {hasError && (
        <div style={{
          padding: '16px',
          backgroundColor: '#fee',
          color: '#c00',
          fontFamily: 'monospace',
          flex: 1,
          overflow: 'auto'
        }}>
          ❌ {error}
        </div>
      )}
      
      {!hasError && hasOutput && (
        <pre style={{
          margin: 0,
          padding: '16px',
          fontFamily: 'monospace',
          fontSize: '14px',
          flex: 1,
          overflow: 'auto',
          backgroundColor: '#fff'
        }}>
          {output}
        </pre>
      )}
      
      {!hasError && !hasOutput && (
        <div style={{
          padding: '16px',
          color: '#999',
          fontStyle: 'italic',
          flex: 1
        }}>
          Formatted JSON will appear here...
        </div>
      )}
    </div>
  );
};