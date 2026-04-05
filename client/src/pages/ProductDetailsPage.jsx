import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductDetailsPage({ products }) {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="empty-state card">
        <h2>Product not found</h2>
        <p>The product you&apos;re looking for does not exist or may have been removed.</p>
        <Link className="button" to="/products">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <section className="product-detail card">
      <div className="product-detail__image-wrap">
        <img src={product.image} alt={product.name} className="product-detail__image" />
      </div>

      <div className="product-detail__content">
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-detail__description">{product.description}</p>

        <div className="product-detail__stats">
          <div className="detail-stat">
            <span>Price</span>
            <strong>Rs. {product.price.toLocaleString('en-IN')}</strong>
          </div>
          <div className="detail-stat">
            <span>Rating</span>
            <strong>{product.rating} / 5</strong>
          </div>
          <div className="detail-stat">
            <span>Stock</span>
            <strong>{product.stock} available</strong>
          </div>
        </div>

        <div className="product-detail__actions">
          <button type="button" className="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          <Link to="/cart" className="button button--ghost">
            Go to Cart
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
