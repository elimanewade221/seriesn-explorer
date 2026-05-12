import { useState, useMemo } from 'react';
import seriesData from '../data/series.json';
import SerieCard from '../components/SerieCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const PAGE_SIZE = 8;

export default function Accueil() {
  const [recherche, setRecherche] = useState('');
  const [genreActif, setGenreActif] = useState('');
  const [chaineActive, setChaineActive] = useState('');
  const [page, setPage] = useState(1);

  const genres = useMemo(() => {
    const set = new Set();
    seriesData.forEach(s => s.genre.forEach(g => set.add(g)));
    return [...set].sort();
  }, []);

  const chaines = useMemo(() => {
    return [...new Set(seriesData.map(s => s.chaine))].sort();
  }, []);

  const seriesFiltrees = useMemo(() => {
    return seriesData.filter(s => {
      const matchRecherche = s.titre.toLowerCase().includes(recherche.toLowerCase());
      const matchGenre = genreActif === '' || s.genre.includes(genreActif);
      const matchChaine = chaineActive === '' || s.chaine === chaineActive;
      return matchRecherche && matchGenre && matchChaine;
    });
  }, [recherche, genreActif, chaineActive]);

  const seriesAffichees = seriesFiltrees.slice(0, page * PAGE_SIZE);
  const aPlus = seriesAffichees.length < seriesFiltrees.length;

  function handleFiltre(type, valeur) {
    setPage(1);
    if (type === 'genre') setGenreActif(valeur);
    if (type === 'chaine') setChaineActive(valeur);
  }

  function handleRecherche(val) {
    setRecherche(val);
    setPage(1);
  }

  return (
    <main className="page-accueil">
      <div className="accueil-header">
        <h1>Découvrez les séries sénégalaises</h1>
        <p>Le meilleur du cinéma et de la télévision au Sénégal</p>
      </div>

      <div className="accueil-controls">
        <SearchBar valeur={recherche} onChange={handleRecherche} />
        <FilterBar
          genres={genres}
          chaines={chaines}
          genreActif={genreActif}
          chaineActive={chaineActive}
          onGenre={val => handleFiltre('genre', val)}
          onChaine={val => handleFiltre('chaine', val)}
        />
      </div>

      <div className="resultats-count">
        <strong>{seriesFiltrees.length}</strong> série{seriesFiltrees.length !== 1 ? 's' : ''} trouvée{seriesFiltrees.length !== 1 ? 's' : ''}
      </div>

      {seriesFiltrees.length === 0 ? (
        <div className="empty-state">
          <p>🎬 Aucune série ne correspond à votre recherche.</p>
          <button onClick={() => { setRecherche(''); setGenreActif(''); setChaineActive(''); }}>
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <>
          <div className="series-grid">
            {seriesAffichees.map(serie => (
              <SerieCard key={serie.id} serie={serie} />
            ))}
          </div>
          {aPlus && (
            <div className="voir-plus-wrapper">
              <button className="btn-voir-plus" onClick={() => setPage(p => p + 1)}>
                Voir plus ({seriesFiltrees.length - seriesAffichees.length} restantes)
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
