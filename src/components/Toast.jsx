function Toast({ message, type = 'default', visible }) {
  if (!visible) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      <div className={`toast ${type === 'success' ? 'toast-success' : ''}`}>
        {type === 'success' && <span aria-hidden="true">✅</span>}
        {message}
      </div>
    </div>
  );
}

export default Toast;
