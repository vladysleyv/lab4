import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllWorkouts } from '../features/workouts/workoutsSlice';
import { useTheme } from '../context/ThemeContext';

function Header() {
  const totalCount = useSelector(selectAllWorkouts).length;
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <div className="container header-content">
        <div className="header-brand">
          <Link to="/" className="brand-link">
            <h1>🏋️ FitDiary: Щоденник фітнес-тренувань</h1>
          </Link>
          <p className="header-subtitle">
            Контроль навантажень, вправ та тижневого прогресу (Записів: {totalCount})
          </p>
        </div>

        <nav className="header-nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Головна
          </NavLink>
          <button type="button" className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️ Світла тема' : '🌙 Темна тема'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;