import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__image-wrap">
        <img src={product.image} alt={product.name} className="product-card__image" />
      </Link>

      <div className="product-card__content">
        <span className="product-card__category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-card__title">
          {product.name}
        </Link>
        <p className="product-card__description">{product.description}</p>

        <div className="product-card__meta">
          <strong>Rs. {product.price.toLocaleString('en-IN')}</strong>
          <span>{product.rating} star rating</span>
        </div>

        <div className="product-card__actions">
          <button type="button" className="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          <Link to={`/products/${product.id}`} className="button button--ghost">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
