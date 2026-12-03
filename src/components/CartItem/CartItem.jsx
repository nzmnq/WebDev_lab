import React from 'react';
import { Link } from 'react-router-dom';
import SecondaryButton from '../ui/SecondaryButton/SecondaryButton';
import './CartItem.css';

const CATEGORY_LABELS = {
  military: 'Військовий',
  transport: 'Транспортний',
  rescue: 'Рятувальний',
  civilian: 'Цивільний'
};

const CartItem = ({ item, onIncrement, onDecrement, onRemove }) => {
  const categoryLabel = CATEGORY_LABELS[item.category] || item.category;
  const linePassengers = (Number(item.passengers) || 0) * item.quantity;

  return (
    <article className="cart-item" data-id={item.id}>
      <Link to={`/item/${item.id}`} className="cart-item__media">
        {item.image ? (
          <img src={item.image} alt={item.name} className="cart-item__img" />
        ) : (
          <span className="cart-item__placeholder">235x180</span>
        )}
      </Link>

      <div className="cart-item__details">
        <span className="cart-item__badge">{categoryLabel}</span>
        <Link to={`/item/${item.id}`} className="cart-item__title">
          {item.name}
        </Link>
        <p className="cart-item__specs">
          Макс. швидкість: {item.maxSpeed} км/год • Пасажири: {item.passengers} місць
        </p>
      </div>

      <div className="cart-item__controls">
        <div className="cart-item__qty" aria-label={`Кількість ${item.name}`}>
          <button
            type="button"
            className="cart-item__qty-btn"
            onClick={() => onDecrement(item.id)}
            aria-label={`Зменшити кількість ${item.name}`}
          >
            −
          </button>
          <span className="cart-item__qty-value">{item.quantity}</span>
          <button
            type="button"
            className="cart-item__qty-btn"
            onClick={() => onIncrement(item.id)}
            aria-label={`Збільшити кількість ${item.name}`}
          >
            +
          </button>
        </div>

        <div className="cart-item__subtotal">
          <span className="cart-item__subtotal-label">Місткість</span>
          <span className="cart-item__subtotal-value">{linePassengers} місць</span>
        </div>

        <div className="cart-item__remove">
          <SecondaryButton
            className="btn-cart-remove"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </SecondaryButton>
        </div>
      </div>
    </article>
  );
};

export default CartItem;
