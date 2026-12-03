import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CartItem from '../../components/CartItem/CartItem';
import PrimaryButton from '../../components/ui/PrimaryButton/PrimaryButton';
import SecondaryButton from '../../components/ui/SecondaryButton/SecondaryButton';
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart
} from '../../redux/actions';
import {
  selectCartItems,
  selectCartTotalCount,
  selectCartTotalPassengers
} from '../../redux/selectors';
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalCount = useSelector(selectCartTotalCount);
  const totalPassengers = useSelector(selectCartTotalPassengers);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleIncrement = (id) => {
    setOrderConfirmed(false);
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    setOrderConfirmed(false);
    dispatch(decrementQuantity(id));
  };

  const handleRemove = (id) => {
    setOrderConfirmed(false);
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    setOrderConfirmed(false);
    dispatch(clearCart());
  };

  const handleContinue = () => {
    setOrderConfirmed(true);
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Cart</h1>
        <span className="cart-count">
          Позицій: {cartItems.length} • Одиниць: {totalCount}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
          <h2 className="cart-empty__title">Ваш кошик порожній</h2>
          <p className="cart-empty__desc">
            Перейдіть до каталогу, оберіть вертоліт і натисніть «Add to cart» на сторінці товару.
          </p>
          <Link to="/catalog">
            <PrimaryButton>Back to Catalog</PrimaryButton>
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onRemove={handleRemove}
              />
            ))}
          </div>

          <section className="cart-summary">
            <div className="cart-summary__metrics">
              <div className="cart-summary__row">
                <span className="cart-summary__label">Загальна кількість:</span>
                <span className="cart-summary__value">{totalCount} шт.</span>
              </div>
              <div className="cart-summary__row">
                <span className="cart-summary__label">Загальна пасажиромісткість:</span>
                <span className="cart-summary__value">{totalPassengers} місць</span>
              </div>
            </div>

            {orderConfirmed && (
              <div className="cart-notice" role="status">
                Підсумок замовлення підтверджено ({totalCount} од., місткість {totalPassengers} місць). Готово до наступного етапу оформлення.
              </div>
            )}

            <div className="cart-actions">
              <Link to="/catalog" className="cart-back-link">
                <SecondaryButton className="cart-btn-back">Back to Catalog</SecondaryButton>
              </Link>

              <div className="cart-actions__right">
                <SecondaryButton onClick={handleClearCart}>
                  Clear Cart
                </SecondaryButton>
                <PrimaryButton onClick={handleContinue}>
                  Continue
                </PrimaryButton>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Cart;
