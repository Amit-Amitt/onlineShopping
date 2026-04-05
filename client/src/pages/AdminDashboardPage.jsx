import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { apiRequest } from '../lib/api';

const initialForm = {
  name: '',
  category: '',
  price: '',
  rating: '',
  stock: '',
  image: '',
  description: '',
};

function AdminDashboardPage({ auth, onAddProduct, onDeleteProduct, products, productsError }) {
  const { authHeaders, isAdmin, isAuthenticated } = auth;
  const [formData, setFormData] = useState(initialForm);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="empty-state card">
        <h1>Admin access required</h1>
        <p>Only admin users can manage the product catalog.</p>
        <Link className="button" to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage('');
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await apiRequest('/products', {
        method: 'POST',
        headers: authHeaders,
        body: {
          ...formData,
          price: Number(formData.price),
          rating: Number(formData.rating),
          stock: Number(formData.stock),
        },
      });

      onAddProduct(response.product);
      setFormData(initialForm);
      setStatusMessage(response.message);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (productId) => {
    setStatusMessage('');
    setErrorMessage('');
    setPendingDeleteId(productId);

    try {
      const response = await apiRequest(`/products/${productId}`, {
        method: 'DELETE',
        headers: authHeaders,
      });

      onDeleteProduct(productId);
      setStatusMessage(response.message);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setPendingDeleteId('');
    }
  };

  return (
    <div className="admin-layout">
      <section className="card">
        <span className="eyebrow">Admin Dashboard</span>
        <h1>Add a new product</h1>
        <p>Create and remove products from the live catalog using your admin account.</p>

        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Product name"
            required
          />
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            required
          />
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            required
          />
          <input
            name="rating"
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Rating"
            required
          />
          <input
            name="stock"
            type="number"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock"
            required
          />
          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
            required
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            rows="4"
            required
          />

          <button type="submit" className="button" disabled={isSubmitting}>
            {isSubmitting ? 'Adding Product...' : 'Add Product'}
          </button>
        </form>

        {statusMessage && <p className="success-text">{statusMessage}</p>}
        {errorMessage && <p className="form-message form-message--error">{errorMessage}</p>}
        {productsError && !errorMessage ? (
          <p className="form-message form-message--warning">{productsError}</p>
        ) : null}
      </section>

      <section className="card">
        <h2>Current catalog</h2>
        <div className="admin-product-list">
          {products.map((product) => (
            <div key={product.id} className="admin-product-item">
              <div>
                <strong>{product.name}</strong>
                <p>
                  {product.category} • Rs. {product.price.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="admin-product-actions">
                <span>{product.stock} in stock</span>
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => handleDelete(product.id)}
                  disabled={pendingDeleteId === product.id}
                >
                  {pendingDeleteId === product.id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
