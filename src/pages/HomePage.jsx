import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="fade-in">
                        Discover the <span className="">Culinary Treasures</span> of India
                    </h1>
                    <p className="hero-subtitle">
                        Explore authentic recipes and cultural heritage from all 28 Indian states
                    </p>
                    <div className="hero-buttons">
                        <Link to="/states" className="btn btn-primary">
                            Explore States 🗺️
                        </Link>
                        <Link to="/search" className="btn btn-secondary">
                            Search Recipes 🔍
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="section about-section">
                <div className="container">
                    <h2 className="section-title">A Digital Journey Through Indian Cuisine</h2>
                    <div className="about-grid">
                        <div className="about-card">
                            <div className="about-icon">🍛</div>
                            <h3>28 Indian States</h3>
                            <p>Explore the unique culinary traditions of every state across India</p>
                        </div>
                        <div className="about-card">
                            <div className="about-icon">📖</div>
                            <h3>Authentic Recipes</h3>
                            <p>Step-by-step cooking instructions for traditional dishes</p>
                        </div>
                        <div className="about-card">
                            <div className="about-icon">🏛️</div>
                            <h3>Cultural Heritage</h3>
                            <p>Learn about the rich history and traditions behind each dish</p>
                        </div>
                        <div className="about-card">
                            <div className="about-icon">🔍</div>
                            <h3>Easy Search</h3>
                            <p>Find recipes by state, dish name, ingredients, or cooking time</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features-section">
                <div className="container">
                    <h2 className="section-title">Why Explore Indian Food Heritage?</h2>
                    <div className="features-grid">
                        <div className="feature-item">
                            <h3>🌍 Regional Diversity</h3>
                            <p>From the spicy curries of Andhra to the delicate flavors of Kerala, discover how geography shapes cuisine</p>
                        </div>
                        <div className="feature-item">
                            <h3>👨‍🍳 Learn & Cook</h3>
                            <p>Easy-to-follow recipes with ingredients and cooking steps for home chefs of all skill levels</p>
                        </div>
                        <div className="feature-item">
                            <h3>📚 Cultural Education</h3>
                            <p>Understand the festivals, traditions, and stories that make each dish special</p>
                        </div>
                        <div className="feature-item">
                            <h3>🎯 Beginner Friendly</h3>
                            <p>Clean interface, organized by state, with difficulty ratings and cooking times</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container cta-content">
                    <h2>Ready to Start Your Culinary Journey?</h2>
                    <p>Explore the flavors, stories, and traditions of India's diverse food culture</p>
                    <Link to="/states" className="btn btn-primary btn-large">
                        Explore All 28 States →
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default HomePage;
