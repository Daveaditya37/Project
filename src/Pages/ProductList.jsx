import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../Features/Product/productSlice";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../App.css";

export default function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { products, loading } = useSelector((state) => state.products);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // ✅ FETCH ONLY IF PRODUCTS ARE EMPTY
 useEffect(() => {
  if (products.length === 0) {
    dispatch(getProducts());
  }
}, [dispatch, products.length]);

  if (loading) {
    return <p className="products-status">Loading products...</p>;
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h2 className="products-title">Products</h2>
        <Link to="/productcrud"  className="product" reloadDocument>Add/Delete Products</Link>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="product-image"
            />

            <h3 className="product-title">{product.title}</h3>

            <p className="product-description">
              {product.description?.slice(0, 70)}...
            </p>

            <p className="product-price">₹ {product.price}</p>

            <button className="product-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
