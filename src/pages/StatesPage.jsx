import { useState, useEffect } from 'react';
import axios from 'axios';
import StateCard from '../components/StateCard';
import './StatesPage.css';

function StatesPage() {
    const [states, setStates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchStates();
    }, []);

    const fetchStates = async () => {
        try {
            const response = await axios.get('/api/states');
            setStates(response.data.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load states. Please try again.');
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

    if (error) {
        return (
            <div className="container section">
                <div className="error-message">{error}</div>
            </div>
        );
    }

    return (
        <div className="states-page">
            <section className="page-header">
                <div className="container">
                    <h1>Explore All 28 States of India</h1>
                    <p>Discover the unique culinary traditions and famous dishes from each state</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="states-grid grid grid-3">
                        {states.map((state) => (
                            <StateCard key={state._id} state={state} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default StatesPage;
