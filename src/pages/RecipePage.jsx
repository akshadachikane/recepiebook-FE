import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './RecipePage.css';

function RecipePage() {
    const { dishId } = useParams();
    const [recipeData, setRecipeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchRecipe();
    }, [dishId]);

    const fetchRecipe = async () => {
        try {
            const response = await axios.get(`/api/recipes/${dishId}`);
            setRecipeData(response.data.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load recipe. Please try again.');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !recipeData) {
        return (
            <div className="container section">
                <div className="error-message">{error || 'Recipe not found'}</div>
                <Link to="/states" className="btn btn-primary">Back to States</Link>
            </div>
        );
    }

    const { dish, recipe } = recipeData;

    return (
        <div className="recipe-page">
            <section className="recipe-hero">
                <div className="recipe-hero-overlay"></div>
                <div className="container recipe-hero-content">
                    <h1>{dish.name}</h1>
                    <div className="recipe-meta">
                        {dish.stateId && <span>📍 {dish.stateId.name}</span>}
                        <span>⏱️ {dish.cookingTime} mins</span>
                        <span>🎯 {dish.difficulty}</span>
                        <span>🍽️ {recipe.servings} servings</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="recipe-content">
                        <div className="recipe-description card">
                            <h2>About This Dish</h2>
                            <p>{dish.description}</p>
                        </div>

                        <div className="recipe-main">
                            <div className="ingredients-section card">
                                <h2>🥘 Ingredients</h2>
                                <ul className="ingredients-list">
                                    {recipe.ingredients.map((ingredient, index) => (
                                        <li key={index}>
                                            <span className="ingredient-name">{ingredient.name}</span>
                                            <span className="ingredient-quantity">{ingredient.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="steps-section card">
                                <h2>👨‍🍳 Cooking Steps</h2>
                                <ol className="steps-list">
                                    {recipe.steps.map((step, index) => (
                                        <li key={index}>
                                            <div className="step-number">{index + 1}</div>
                                            <p>{step}</p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>

                        <div className="recipe-info card">
                            <h3>⏰ Time Required</h3>
                            <div className="time-info">
                                <div>
                                    <strong>Preparation:</strong> {recipe.preparationTime} minutes
                                </div>
                                <div>
                                    <strong>Cooking:</strong> {dish.cookingTime} minutes
                                </div>
                            </div>
                        </div>

                        <Link to={`/state/${dish.stateId._id}`} className="btn btn-secondary back-btn">
                            ← More {dish.stateId.name} Dishes
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default RecipePage;
