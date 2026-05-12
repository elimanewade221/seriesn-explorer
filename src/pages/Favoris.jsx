import { Link } from 'react-router-dom';
import { useFavoris } from '../context/FavorisContext';
import SerieCard from '../components/SerieCard';

export default function Favoris() {
  const { favoris } = useFavoris();

  return (
    <main className="page-favoris">
      <div className="favoris-header">
        <h1>Mes Favoris</h1>
        <p>{favoris.length} série{favoris.length !== 1 ? 's' : ''} sauvegardée{favoris.length !== 1 ? 's' : ''}</p>
      </div>

      {favoris.length === 0 ? (
        <div className="empty-favoris">
          <span className="empty-icon">💫</span>
          <h2>Votre liste de favoris est vide</h2>
          <p>
            Explorez notre catalogue et ajoutez les séries qui vous plaisent !
            Cliquez sur le cœur ♡ sur une carte ou sur la page de détail.
          </p>
          <Link to="/" className="btn-explorer">
            Explorer le catalogue
          </Link>
        </div>
      ) : (
        <div className="series-grid">
          {favoris.map(serie => (
            <SerieCard key={serie.id} serie={serie} />
          ))}
        </div>
      )}
    </main>
  );
}
