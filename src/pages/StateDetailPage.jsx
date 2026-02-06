import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import DishCard from '../components/DishCard';
import './StateDetailPage.css';

function StateDetailPage() {
    const { id } = useParams();
    const [stateData, setStateData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchStateDetails();
    }, [id]);

    const fetchStateDetails = async () => {
        try {
            const response = await axios.get(`/api/states/${id}`);
            setStateData(response.data.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load state details. Please try again.');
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

    if (error || !stateData) {
        return (
            <div className="container section">
                <div className="error-message">{error || 'State not found'}</div>
                <Link to="/states" className="btn btn-primary">Back to States</Link>
            </div>
        );
    }

    return (
        <div className="state-detail-page">
            <section className="state-hero">
                <div className="state-hero-overlay"></div>
                <div className="container state-hero-content">
                    <div className="state-badge">{stateData.region}</div>
                    <h1>{stateData.name}</h1>
                    <p className="state-capital">Capital: {stateData.capital}</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="state-info-card">
                        <h2>Cultural Background</h2>
                        <p>{stateData.culturalBackground}</p>
                    </div>

                    <div className="dishes-section">
                        <h2>Famous Dishes from {stateData.name}</h2>
                        {stateData.dishes && stateData.dishes.length > 0 ? (
                            <div className="dishes-grid grid grid-3">
                                {stateData.dishes.map((dish) => (
                                    <DishCard key={dish._id} dish={dish} />
                                ))}
                            </div>
                        ) : (
                            <p className="no-dishes">No dishes found for this state.</p>
                        )}
                    </div>

                    <Link to="/states" className="btn btn-secondary back-btn">
                        ← Back to All States
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default StateDetailPage;
