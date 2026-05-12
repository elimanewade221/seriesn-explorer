import { NavLink } from 'react-router-dom';
import { useFavoris } from '../context/FavorisContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { favoris } = useFavoris();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <span className="brand-icon">🎬</span>
        <span className="brand-name">SerieSN Explorer</span>
      </NavLink>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? 'actif' : ''}`}
        >
          Accueil
        </NavLink>

        <NavLink
          to="/favoris"
          className={({ isActive }) => `nav-link ${isActive ? 'actif' : ''}`}
        >
          Favoris
          {favoris.length > 0 && (
            <span className="badge-favoris">{favoris.length}</span>
          )}
        </NavLink>

        <button
          className="btn-theme"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Mode sombre' : 'Mode clair'}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
}
