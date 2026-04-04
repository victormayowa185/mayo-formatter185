interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const JsonInput = ({ value, onChange }: JsonInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ 
        padding: '8px 16px', 
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #ddd',
        fontWeight: 'bold'
      }}>
        Input JSON
      </div>
      <textarea
        value={value}
        onChange={handleChange}
        placeholder='{"key": "value"} or [1, 2, 3]'
        style={{
          flex: 1,
          padding: '16px',
          fontFamily: 'monospace',
          fontSize: '14px',
          border: 'none',
          resize: 'none',
          outline: 'none',
          backgroundColor: '#fafafa'
        }}
      />
    </div>
  );
};