import { Link } from 'react-router-dom';
import './StateCard.css';

function StateCard({ state }) {
    return (
        <Link to={`/state/${state._id}`} className="state-card">
            <div className="state-card-image">
                <img
                    src={state.image}
                    alt={state.name}
                    className="state-img"
                />
                <div className="state-card-overlay"></div>
                <div className="state-card-region">{state.region}</div>
            </div>
            <div className="state-card-content">
                <h3>{state.name}</h3>
                <p className="state-capital">Capital: {state.capital}</p>
                <p className="state-description">{state.culturalBackground?.substring(0, 100)}...</p>
                <div className="state-card-footer">
                    <span className="view-more">Explore Dishes →</span>
                </div>
            </div>
        </Link>
    );
}

export default StateCard;
