import React from 'react';

const FoodCard = ({ food, onAddToCart }) => {
    return (
        <div className="food-card glass">
            <img src={food.image} alt={food.name} className="food-image" />
            <div className="food-info">
                <div className="food-name">{food.name}</div>
                <div className="food-desc">{food.description}</div>
                <div className="food-footer">
                    <div className="food-price">${food.price.toFixed(2)}</div>
                    <button className="add-btn" onClick={() => onAddToCart(food)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
