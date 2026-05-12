import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { useFavoris } from '../context/FavorisContext';

export default function SerieCard({ serie }) {
  const { estFavori, ajouterFavori, retirerFavori } = useFavoris();
  const favori = estFavori(serie.id);

  function toggleFavori(e) {
    e.preventDefault();
    e.stopPropagation();
    if (favori) {
      retirerFavori(serie.id);
    } else {
      ajouterFavori(serie);
    }
  }

  return (
    <Link to={`/serie/${serie.id}`} className="serie-card">
      <div className="card-image-wrapper">
        <img src={serie.image} alt={serie.titre} loading="lazy" />
        {serie.enCours && <span className="badge-encours">En cours</span>}
        <button
          className={`btn-favori ${favori ? 'actif' : ''}`}
          onClick={toggleFavori}
          title={favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          {favori ? '♥' : '♡'}
        </button>
      </div>
      <div className="card-body">
        <h3 className="card-titre">{serie.titre}</h3>
        <span className="card-chaine">{serie.chaine}</span>
        <StarRating note={serie.note} />
        <div className="card-genres">
          {serie.genre.map(g => (
            <span key={g} className="tag-genre">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
