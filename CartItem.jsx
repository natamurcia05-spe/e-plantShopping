import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList() {
    const [showCart, setShowCart] = useState(false);
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const plantsArray = [
        {
            category: "Air Purifying",
            plants: [
                { name: "Snake Plant", image: "https://example.com/snake.jpg", cost: 15 },
                { name: "Spider Plant", image: "https://example.com/spider.jpg", cost: 12 }
            ]
        },
        // Añadir más categorías y plantas hasta llegar a 6
    ];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    return (
        <div>
            <nav className="navbar">
                <div className="cart-icon" onClick={() => setShowCart(true)}>
                    🛒 <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
                </div>
            </nav>
            {showCart ? (
                <CartItem onContinueShopping={() => setShowCart(false)} />
            ) : (
                <div className="product-grid">
                    {plantsArray.map(category => (
                        <div key={category.category}>
                            <h2>{category.category}</h2>
                            {category.plants.map(plant => (
                                <div key={plant.name} className="product-card">
                                    <img src={plant.image} alt={plant.name} />
                                    <h3>{plant.name}</h3>
                                    <p>${plant.cost}</p>
                                    <button onClick={() => handleAddToCart(plant)}>Add to Cart</button>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductList;
