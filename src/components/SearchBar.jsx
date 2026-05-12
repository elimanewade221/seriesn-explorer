export default function SearchBar({ valeur, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Rechercher une série..."
        value={valeur}
        onChange={e => onChange(e.target.value)}
      />
      {valeur && (
        <button className="clear-btn" onClick={() => onChange('')}>✕</button>
      )}
    </div>
  );
}
