import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar({ auth, products, isDarkMode, onToggleDarkMode }) {
  const [query, setQuery] = useState('');
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const { isAdmin, isAuthenticated, logout, user } = auth;

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const normalizedQuery = query.trim().toLowerCase();
    const matchedProduct = products.find((product) =>
      product.name.toLowerCase().includes(normalizedQuery),
    );

    if (normalizedQuery && matchedProduct) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      return;
    }

    navigate(`/products${normalizedQuery ? `?search=${encodeURIComponent(query)}` : ''}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link className="navbar__brand" to="/">
          <span className="navbar__logo">M</span>
          <div>
            <strong>RAVISHOP</strong>
            <span>Shop smart, live modern</span>
          </div>
        </Link>

        <form className="navbar__search" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            placeholder="Search for products, brands and more"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>

        <nav className="navbar__actions">
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/about">About</NavLink>
          {isAdmin ? <NavLink to="/admin">Admin</NavLink> : null}
          <NavLink className="cart-pill" to="/cart">
            Cart <span>{cartCount}</span>
          </NavLink>
          {isAuthenticated ? (
            <>
              <span className="navbar__user">Hi, {user?.name?.split(' ')[0] || 'User'}</span>
              <button type="button" className="button button--ghost" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/signup">Signup</NavLink>
              <NavLink className="button button--ghost" to="/login">
                Login
              </NavLink>
            </>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
