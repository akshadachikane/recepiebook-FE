import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3 className="gradient-text">Indian Food Heritage</h3>
                    <p>Celebrating the culinary diversity of India across all 28 states</p>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/states">Explore States</a></li>
                        <li><a href="/search">Search Recipes</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>About</h4>
                    <p>A comprehensive digital platform showcasing authentic Indian recipes, cultural backgrounds, and culinary traditions from every corner of India.</p>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Indian Food Heritage. All rights reserved.</p>
                    <p>Built with ❤️ to preserve and share India's rich culinary heritage</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
