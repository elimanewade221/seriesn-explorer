import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import seriesData from '../data/series.json';
import StarRating from '../components/StarRating';
import Loader from '../components/Loader';
import { useFavoris } from '../context/FavorisContext';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { estFavori, ajouterFavori, retirerFavori } = useFavoris();

  const [serie, setSerie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notePerso, setNotePerso] = useState(null);

  useEffect(() => {
    setLoading(true);
    setSerie(null);

    const timer = setTimeout(() => {
      const trouvee = seriesData.find(s => s.id === parseInt(id));
      setSerie(trouvee || null);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) return <Loader />;

  if (!serie) {
    return (
      <div className="error-page">
        <div className="error-content">
          <span className="error-icon">🎬</span>
          <h2>Série introuvable</h2>
          <p>La série avec l'identifiant <strong>#{id}</strong> n'existe pas dans notre catalogue.</p>
          <button className="btn-retour" onClick={() => navigate('/')}>
            ← Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const favori = estFavori(serie.id);
  const noteAffichee = notePerso !== null ? notePerso : serie.note;

  function toggleFavori() {
    if (favori) {
      retirerFavori(serie.id);
    } else {
      ajouterFavori(serie);
    }
  }

  return (
    <main className="page-detail">
      <button className="btn-retour" onClick={() => navigate(-1)}>
        ← Retour
      </button>

      <div className="detail-container">
        <div className="detail-image-col">
          <img src={serie.image} alt={serie.titre} className="detail-image" />
          {serie.enCours && <span className="badge-encours grand">En cours</span>}
        </div>

        <div className="detail-info-col">
          <h1 className="detail-titre">{serie.titre}</h1>

          <div className="detail-meta">
            <span className="meta-item">📺 {serie.chaine}</span>
            <span className="meta-item">📅 {serie.annee}</span>
            <span className="meta-item">🎬 {serie.saisons} saison{serie.saisons > 1 ? 's' : ''}</span>
          </div>

          <StarRating
            note={noteAffichee}
            interactive={true}
            onRate={n => setNotePerso(n)}
          />
          {notePerso !== null && (
            <p className="note-perso-msg">Vous avez noté cette série {notePerso}/5 ⭐</p>
          )}

          <div className="detail-genres">
            {serie.genre.map(g => (
              <span key={g} className="tag-genre grand">{g}</span>
            ))}
          </div>

          <div className="detail-synopsis">
            <h3>Synopsis</h3>
            <p>{serie.synopsis}</p>
          </div>

          <div className="detail-acteurs">
            <h3>Acteurs principaux</h3>
            <div className="acteurs-liste">
              {serie.acteurs.map(a => (
                <span key={a} className="acteur-tag">{a}</span>
              ))}
            </div>
          </div>

          <button
            className={`btn-favori-detail ${favori ? 'actif' : ''}`}
            onClick={toggleFavori}
          >
            {favori ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
          </button>
        </div>
      </div>
    </main>
  );
}
