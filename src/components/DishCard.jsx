import { Link } from 'react-router-dom';
import './DishCard.css';

function DishCard({ dish }) {
    return (
        <Link to={`/recipe/${dish._id}`} className="dish-card">

            <div className="dish-card-image">

                <img
                    src={dish.image}
                    alt={dish.name}
                    className="dish-img"
                />

                <div className="dish-card-overlay"></div>

                <div className="dish-difficulty">{dish.difficulty}</div>

                <div className="dish-time">
                    <span>🕐 {dish.cookingTime} mins</span>
                </div>

            </div>

            <div className="dish-card-content">
                <h3>{dish.name}</h3>

                <p className="dish-description">{dish.description}</p>

                {dish.stateId?.name && (
                    <div className="dish-state">
                        <span>📍 {dish.stateId.name}</span>
                    </div>
                )}

                <div className="dish-card-footer">
                    <span className="view-recipe">View Recipe →</span>
                </div>
            </div>

        </Link>
    );
}


export default DishCard;
