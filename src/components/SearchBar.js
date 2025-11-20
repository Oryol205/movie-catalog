import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar = ({ searchTerm, onSearchChange }) => {
    return (
        <div className={styles.searchContainer}>
            <div className={styles.searchBox}>
                <input
                    type="text"
                    placeholder="🔍 Поиск фильмов..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className={styles.searchInput}
                />
            </div>
        </div>
    );
};

export default SearchBar;