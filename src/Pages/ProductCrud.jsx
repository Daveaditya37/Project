import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../features/product/productSlice";

import { Link } from "react-router-dom";

export default function ProductList() {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [form, setForm] = useState({ title: "", price: "" });
  const [editId, setEditId] = useState(null);

  // ✅ FETCH ONLY ONCE (IF EMPTY)
  useEffect(() => {
    if (products.length === 0) {
      dispatch(getProducts());
    }
  }, [dispatch, products.length]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      dispatch(
        updateProduct({
          id: editId,
          title: form.title,
          price: Number(form.price),
        })
      );
      setEditId(null);
    } else {
      dispatch(
        addProduct({
          id: Date.now(),
          title: form.title,
          price: Number(form.price),
        })
      );
    }

    setForm({ title: "", price: "" });
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setForm({
      title: product.title,
      price: product.price,
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(Number(id)));
  };

  if (loading) return <p>Loading...</p>;

  return (
   <div className="product-crud-page">
      <h2 className="product-crud-title">Product CRUD</h2>
      <Link to="/products"  className="product" reloadDocument>All Products</Link>

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          placeholder="Product Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
          required
        />

        <button type="submit">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>₹ {p.price}</td>
                <td>
                  <button
                    className="action-btn edit"
                    onClick={() => handleEdit(p)}
                  >
                    Edit
                  </button>

                  <button
                    className="action-btn delete"
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
