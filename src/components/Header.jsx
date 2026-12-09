import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

export default function Header() {
  const { favorites } = useContext(FavoritesContext);
  return (
    <header className="header">
      <strong>ÕPIKESKUS</strong>
      <span>Koolituste kataloog</span>
      <span className="favorite-count">Lemmikuid: {favorites.length}</span>
    </header>
  );
}
