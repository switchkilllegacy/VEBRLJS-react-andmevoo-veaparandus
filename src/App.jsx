import { useState, useContext } from 'react';
import Header from './components/Header';
import CourseFilters from './components/CourseFilters';
import CourseList from './components/CourseList';
import { FavoritesContext } from './context/FavoritesContext';
import { categories, courses } from './data';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Kõik');
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites } = useContext(FavoritesContext);

  const visibleCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesCategory = category === 'Kõik' || course.category === category;
    const matchesFavorites = !showFavorites || favorites.includes(course.id);
    return matchesSearch && matchesCategory && matchesFavorites;
  });

  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="intro">
          <p className="eyebrow">ÕPIKESKUSE KOOLITUSED</p>
          <h1>Leia endale sobiv koolitus</h1>
          <p>
            Otsi kursusi, filtreeri kategooria järgi ja lisa huvipakkuvad
            lemmikutesse.
          </p>
        </section>
        <CourseFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          showFavorites={showFavorites}
          onShowFavoritesChange={setShowFavorites}
        />
        <CourseList courses={visibleCourses} />
      </main>
      <footer className="footer">
        ÕPIKESKUS · Koolituste kataloogi õppematerjal
      </footer>
    </div>
  );
}
