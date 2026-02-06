import { useState } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import StateCard from '../components/StateCard';
import DishCard from '../components/DishCard';
import './SearchPage.css';

function SearchPage() {
    const [results, setResults] = useState({ states: [], dishes: [] });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (filters) => {
        setLoading(true);
        setError(null);
        setSearched(true);

        try {
            const params = new URLSearchParams();
            if (filters.q) params.append('q', filters.q);
            if (filters.cookingTime) params.append('cookingTime', filters.cookingTime);
            if (filters.ingredient) params.append('ingredient', filters.ingredient);
            if (filters.difficulty) params.append('difficulty', filters.difficulty);

            const response = await axios.get(`/api/search?${params.toString()}`);
            setResults(response.data.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to search. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="search-page">
            <section className="page-header">
                <div className="container">
                    <h1>Search Recipes</h1>
                    <p>Find dishes by name, state, ingredients, cooking time, or difficulty</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <SearchBar onSearch={handleSearch} />

                    {loading && (
                        <div className="loading">
                            <div className="spinner"></div>
                        </div>
                    )}

                    {error && (
                        <div className="error-message">{error}</div>
                    )}

                    {!loading && searched && (
                        <div className="search-results">
                            {results.states.length > 0 && (
                                <div className="results-section">
                                    <h2>States ({results.states.length})</h2>
                                    <div className="grid grid-3">
                                        {results.states.map((state) => (
                                            <StateCard key={state._id} state={state} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {results.dishes.length > 0 && (
                                <div className="results-section">
                                    <h2>Dishes ({results.dishes.length})</h2>
                                    <div className="grid grid-3">
                                        {results.dishes.map((dish) => (
                                            <DishCard key={dish._id} dish={dish} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {results.states.length === 0 && results.dishes.length === 0 && (
                                <div className="no-results">
                                    <h3>No results found</h3>
                                    <p>Try adjusting your search filters or try different keywords</p>
                                </div>
                            )}
                        </div>
                    )}

                    {!searched && !loading && (
                        <div className="search-placeholder">
                            <div className="placeholder-icon">🔍</div>
                            <h3>Start Your Search</h3>
                            <p>Use the search bar above to find states and dishes</p>
                            <div className="search-tips">
                                <h4>Search Tips:</h4>
                                <ul>
                                    <li>🏛️ Search by state name (e.g., "Maharashtra", "Kerala")</li>
                                    <li>🍛 Search by dish name (e.g., "Biryani", "Dosa")</li>
                                    <li>🥬 Filter by ingredient (e.g., "rice", "coconut")</li>
                                    <li>⏱️ Filter by cooking time (e.g., 30 minutes or less)</li>
                                    <li>🎯 Filter by difficulty level (Easy, Medium, Hard)</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

export default SearchPage;
