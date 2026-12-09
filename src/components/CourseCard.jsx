import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

export default function CourseCard({ name, category, length, level, id }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favorites.includes(id);

  return <article className="course-card">
    <div className="course-topline"><span className="category">{category}</span><span className="level">{level}</span></div>
    <h3>{name}</h3>
    <p className="duration">{length}</p>
    <button className={isFavorite ? "favorite active" : "favorite"} onClick={() => toggleFavorite(id)}>
      {isFavorite ? "★ Lemmik" : "☆ Lisa lemmikuks"}
    </button>
  </article>;
}