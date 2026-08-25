import React, { useState } from "react";
import Cards from "../../component/Cards/Cards";
import "./Home.css";

function Home({ products, addProduct, deleteProduct }) {
  const [showForm, setShowForm] = useState(false);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !product.name ||
      !product.price ||
      !product.category ||
      !product.image ||
      !product.description
    ) {
      alert("Please fill all fields");
      return;
    }

    addProduct(product);

    setProduct({
      name: "",
      price: "",
      category: "",
      image: "",
      description: "",
    });

    setShowForm(false);
  };

  return (
    <main className="home">

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Notes Management</h1>

          <p>
            Add and manage your Notes easily.
          </p>

          <button
            className="add-btn"
            onClick={() => setShowForm(true)}
          >
            + New Notes
          </button>
        </div>  
      </section>

      {/* Product Form */}
      {showForm && (
        <div className="form-overlay">
          <div className="product-form">

            <div className="form-header">
              <h2>Add New Notes</h2>

              <button
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Topic </label>

              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={product.name}
                onChange={handleChange}
              />

              <label>Price</label>

              <input
                type="number"
                name="price"
                placeholder="Enter price"
                value={product.price}
                onChange={handleChange}
              />

              <label>Category</label>

              <input
                type="text"
                name="category"
                placeholder="Example: Electronics"
                value={product.category}
                onChange={handleChange}
              />

              <label>Image URL</label>

              <input
                type="text"
                name="image"
                placeholder="Paste image URL"
                value={product.image}
                onChange={handleChange}
              />

              <label>Description</label>

              <textarea
                name="description"
                placeholder="Enter product description"
                value={product.description}
                onChange={handleChange}
              ></textarea>

              <button
                type="submit"
                className="submit-btn"
              >
                Add Notes
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Notes Section */}
      <section className="products-section">

        <div className="section-title">
          <h2>Listed Notes</h2>

          <span>
            {products.length} product
            {products.length !== 1 ? "s" : ""}
          </span>
        </div>

        {products.length === 0 ? (

          <div className="empty-products">
            <h3>No List Added</h3>

            <p>
              Click the "Add New Notes" button to add your
              first Note.
            </p>
          </div>

        ) : (

          <div className="products-grid">

            {products.map((product) => (
              <Cards
                key={product.id}
                product={product}
                deleteProduct={deleteProduct}
              />
            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default Home;