interface ToolbarProps {
  onFormat: () => void;
  onMinify: () => void;
  onClear: () => void;
  onSample: () => void;
  onCopy: () => void;
  hasOutput: boolean;
}

export const Toolbar = ({
  onFormat,
  onMinify,
  onClear,
  onSample,
  onCopy,
  hasOutput
}: ToolbarProps) => {
  return (
    <div style={{ 
      padding: '16px', 
      borderBottom: '1px solid #ddd',
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap'
    }}>
      <button onClick={onFormat} style={buttonStyle}>
        🔧 Format
      </button>
      <button onClick={onMinify} style={buttonStyle}>
        📦 Minify
      </button>
      <button onClick={onCopy} disabled={!hasOutput} style={{...buttonStyle, ...(hasOutput ? {} : disabledStyle)}}>
        📋 Copy
      </button>
      <button onClick={onClear} style={buttonStyle}>
        🗑️ Clear
      </button>
      <button onClick={onSample} style={buttonStyle}>
        📝 Sample
      </button>
    </div>
  );
};

const buttonStyle = {
  padding: '8px 16px',
  cursor: 'pointer',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  fontSize: '14px'
};

const disabledStyle = {
  opacity: 0.5,
  cursor: 'not-allowed'
};