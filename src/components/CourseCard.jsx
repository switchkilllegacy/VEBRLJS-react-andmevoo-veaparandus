import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

export default function CourseCard({ title, category, duration, level, id }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.includes(id);

  return (
    <article className="course-card">
      <div className="course-topline">
        <span className="category">{category}</span>
        <span className="level">{level}</span>
      </div>
      <h3>{title}</h3>
      <p className="duration">{duration}</p>
      <button
        className={isFavorite ? 'favorite active' : 'favorite'}
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? '★ Lemmik' : '☆ Lisa lemmikuks'}
      </button>
    </article>
  );
}
