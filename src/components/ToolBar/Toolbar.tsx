
import styles from '../../styles/Toolbar.module.css';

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
    <nav className={styles.navbar}>
      {/* Logo Section */}
      <a href="#" className={styles.logo}>
        🧰 MAYO <span>Formatter</span>
      </a>

      {/* Button Group */}
      <div className={styles.buttonGroup}>
        <button onClick={onFormat} className="btn btn-primary">
          <span className={styles.btnIcon}>🔧</span> Format
        </button>
        <button onClick={onMinify} className="btn btn-secondary">
          <span className={styles.btnIcon}>📦</span> Minify
        </button>
        <button
          onClick={onCopy}
          className={`btn btn-secondary ${!hasOutput ? 'btn-disabled' : ''}`}
          disabled={!hasOutput}
        >
          <span className={styles.btnIcon}>📋</span> Copy
        </button>
        <button onClick={onClear} className="btn btn-secondary">
          <span className={styles.btnIcon}>🗑️</span> Clear
        </button>
        <button onClick={onSample} className="btn btn-secondary">
          <span className={styles.btnIcon}>📝</span> Sample
        </button>
      </div>
    </nav>
  );
};