import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('');
    const [cookingTime, setCookingTime] = useState('');
    const [ingredient, setIngredient] = useState('');
    const [difficulty, setDifficulty] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ q: query, cookingTime, ingredient, difficulty });
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <div className="search-inputs">
                <input
                    type="text"
                    placeholder="Search by state or dish name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input-main"
                />

                <div className="search-filters">
                    <input
                        type="text"
                        placeholder="Ingredient"
                        value={ingredient}
                        onChange={(e) => setIngredient(e.target.value)}
                        className="search-filter"
                    />

                    <input
                        type="number"
                        placeholder="Max cooking time (mins)"
                        value={cookingTime}
                        onChange={(e) => setCookingTime(e.target.value)}
                        className="search-filter"
                    />

                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="search-filter"
                    >
                        <option value="">All Difficulties</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>
            </div>

            <button type="submit" className="btn btn-primary search-btn">
                Search 🔍
            </button>
        </form>
    );
}

export default SearchBar;
