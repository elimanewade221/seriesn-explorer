import { createContext, useContext, useState, useEffect } from 'react';

const FavorisContext = createContext();

export function FavorisProvider({ children }) {
  const [favoris, setFavoris] = useState(() => {
    try {
      const saved = localStorage.getItem('seriesn-favoris');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('seriesn-favoris', JSON.stringify(favoris));
  }, [favoris]);

  function ajouterFavori(serie) {
    setFavoris(prev => {
      if (prev.find(s => s.id === serie.id)) return prev;
      return [...prev, serie];
    });
  }

  function retirerFavori(id) {
    setFavoris(prev => prev.filter(s => s.id !== id));
  }

  function estFavori(id) {
    return favoris.some(s => s.id === id);
  }

  return (
    <FavorisContext.Provider value={{ favoris, ajouterFavori, retirerFavori, estFavori }}>
      {children}
    </FavorisContext.Provider>
  );
}

export function useFavoris() {
  return useContext(FavorisContext);
}
