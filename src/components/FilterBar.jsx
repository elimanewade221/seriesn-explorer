export default function FilterBar({ genres, chaines, genreActif, chaineActive, onGenre, onChaine }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Genre :</label>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${genreActif === '' ? 'actif' : ''}`}
            onClick={() => onGenre('')}
          >
            Tous
          </button>
          {genres.map(g => (
            <button
              key={g}
              className={`filter-btn ${genreActif === g ? 'actif' : ''}`}
              onClick={() => onGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Chaîne :</label>
        <select
          value={chaineActive}
          onChange={e => onChaine(e.target.value)}
          className="filter-select"
        >
          <option value="">Toutes les chaînes</option>
          {chaines.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
