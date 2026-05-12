import { useState } from 'react';

export default function StarRating({ note, interactive = false, onRate }) {
  const [hover, setHover] = useState(null);

  const etoiles = [1, 2, 3, 4, 5];

  function getEtat(etoile) {
    const valeur = hover !== null ? hover : note;
    if (valeur >= etoile) return 'pleine';
    if (valeur >= etoile - 0.5) return 'demi';
    return 'vide';
  }

  if (interactive) {
    return (
      <div className="star-rating interactive" title={`Note : ${note}/5`}>
        {etoiles.map(etoile => (
          <span
            key={etoile}
            className={`star ${hover !== null ? (hover >= etoile ? 'active' : '') : (note >= etoile ? 'active' : '')}`}
            onMouseEnter={() => setHover(etoile)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onRate && onRate(etoile)}
          >
            ★
          </span>
        ))}
        <span className="note-label">{note}/5</span>
      </div>
    );
  }

  return (
    <div className="star-rating" title={`Note : ${note}/5`}>
      {etoiles.map(etoile => (
        <span key={etoile} className={`star ${getEtat(etoile)}`}>
          {getEtat(etoile) === 'pleine' ? '★' : getEtat(etoile) === 'demi' ? '⯨' : '☆'}
        </span>
      ))}
      <span className="note-label">{note}/5</span>
    </div>
  );
}
