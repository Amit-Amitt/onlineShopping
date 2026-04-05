import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const {
    cartItems,
    cartTotal,
    clearCart,
    decreaseQuantity,
    increaseQuantity,
    removeFromCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const deliveryFee = cartItems.length ? 99 : 0;
  const finalTotal = cartTotal + deliveryFee;

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="empty-state card">
        <h2>Order placed successfully</h2>
        <p>Your checkout UI flow is complete. This demo does not connect to a backend.</p>
        <Link className="button" to="/products">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (!cartItems.length) {
    return (
      <div className="empty-state card">
        <h2>Your cart is empty</h2>
        <p>Add products from the catalog to see them here.</p>
        <Link className="button" to="/products">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section className="card">
        <h1>Shopping Cart</h1>
        <div className="cart-list">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item__image" />
              <div className="cart-item__info">
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <strong>Rs. {item.price.toLocaleString('en-IN')}</strong>
              </div>
              <div className="cart-item__actions">
                <div className="quantity-control">
                  <button type="button" onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => increaseQuantity(item.id)}>
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="card checkout-card">
        <h2>Checkout</h2>
        <div className="price-row">
          <span>Items total</span>
          <strong>Rs. {cartTotal.toLocaleString('en-IN')}</strong>
        </div>
        <div className="price-row">
          <span>Delivery fee</span>
          <strong>Rs. {deliveryFee.toLocaleString('en-IN')}</strong>
        </div>
        <div className="price-row price-row--total">
          <span>Total payable</span>
          <strong>Rs. {finalTotal.toLocaleString('en-IN')}</strong>
        </div>

        <button type="button" className="button button--full" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
        <button type="button" className="button button--ghost button--full" onClick={clearCart}>
          Clear Cart
        </button>
      </aside>
    </div>
  );
}

export default CartPage;
