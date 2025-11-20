import React, { useState, useEffect } from 'react';
import MovieCard from './components/MovieCard';
import SearchBar from './components/SearchBar';
import Loading from './components/Loading';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Загрузка фильмов с сервера
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3002/movies');

        if (!response.ok) {
          throw new Error('Ошибка загрузки фильмов');
        }

        const moviesData = await response.json();
        setMovies(moviesData);
        setFilteredMovies(moviesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Поиск фильмов
  useEffect(() => {
    const filtered = movies.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMovies(filtered);
  }, [searchTerm, movies]);

  // Обработчик клика по фильму
  const handleMovieClick = (movie) => {
    alert(`Вы выбрали: ${movie.title}\n\n${movie.description}`);
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="App">
        <header className="app-header">
          <h1>🎬 Каталог фильмов</h1>
        </header>
        <main className="app-main">
          <div className="container">
            <div className="error-message">
              <h2>Ошибка загрузки</h2>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Попробовать снова
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎬 Каталог фильмов</h1>
      </header>

      <main className="app-main">
        <div className="container">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <div className="movies-grid">
            {filteredMovies.length > 0 ? (
              filteredMovies.map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={handleMovieClick}
                />
              ))
            ) : (
              <div className="no-results">
                <h3>Фильмы не найдены</h3>
                <p>Попробуйте изменить поисковый запрос</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;