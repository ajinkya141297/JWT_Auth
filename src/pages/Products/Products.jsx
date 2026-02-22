import { useState, useEffect } from 'react'
import { fetchProducts } from '../../services/api'
import './Products.css'

const Products = () => {
  const [products, setProducts] = useState([])
  const [sortOrder, setSortOrder] = useState(null) // 'asc' | 'desc' | null
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === 'asc') return a.price - b.price
    if (sortOrder === 'desc') return b.price - a.price
    return 0
  })

  const handleSort = (order) => {
    setSortOrder((prev) => (prev === order ? null : order))
  }

  return (
    <div className="products-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">🛍️ Products</h1>
          <p className="page-subtitle">Browse our full product catalog</p>
        </div>
        <span className="badge">{sortedProducts.length} Products</span>
      </div>

      <div className="sort-controls">
        <span className="sort-label">Sort by Price:</span>
        <button
          className={`sort-btn ${sortOrder === 'asc' ? 'active' : ''}`}
          onClick={() => handleSort('asc')}
        >
          ↑ Low → High
        </button>
        <button
          className={`sort-btn ${sortOrder === 'desc' ? 'active' : ''}`}
          onClick={() => handleSort('desc')}
        >
          ↓ High → Low
        </button>
        {sortOrder && (
          <button className="sort-btn reset" onClick={() => setSortOrder(null)}>✕ Reset</button>
        )}
      </div>

      {loading && (
        <div className="loading-wrapper">
          <div className="loader"></div>
          <p>Loading products...</p>
        </div>
      )}

      {error && <div className="error-banner">❌ {error}</div>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Title</th>
                <th>Description</th>
                <th>Category</th>
                <th
                  className={`sortable-col ${sortOrder ? 'sorted' : ''}`}
                  onClick={() => handleSort(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  Price (USD) {sortOrder === 'asc' ? '↑' : sortOrder === 'desc' ? '↓' : '⇅'}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedProducts.map((product) => (
                <tr key={product.id}>
                  <td><span className="id-badge">{product.id}</span></td>
                  <td>
                    <img src={product.thumbnail} alt={product.title} className="product-img" />
                  </td>
                  <td className="fw-600">{product.title}</td>
                  <td className="desc-cell">{product.description}</td>
                  <td>
                    <span className="category-tag">{product.category}</span>
                  </td>
                  <td>
                    <span className="price-tag">${product.price.toFixed(2)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Products
