import React from 'react';
import styles from './MovieCard.module.css';

const MovieCard = ({ movie, onClick }) => {
    return (
        <div className={styles.card} onClick={() => onClick(movie)}>
            <div className={styles.posterContainer}>
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className={styles.poster}
                />
                <div className={styles.rating}>
                    ⭐ {movie.rating}
                </div>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{movie.title}</h3>
                <div className={styles.details}>
                    <span className={styles.year}>{movie.year}</span>
                    <span className={styles.genre}>
                        {movie.genre.join(', ')}
                    </span>
                </div>
                <p className={styles.description}>
                    {movie.description}
                </p>
            </div>
        </div>
    );
};

export default MovieCard;