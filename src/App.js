import React, { useState } from "react";
import NavBar from "./component/navBar/NavBar";
import Home from "./Pages/Home/Home";
import Footer from "./component/Footer/Footer";
import "./App.css";

function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
    };

    const updatedProducts = [...products, newProduct];

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );
  };

  return (
    <div className="app">
      <NavBar />

      <Home
        products={products}
        addProduct={addProduct}
        deleteProduct={deleteProduct}
      />

      <Footer />
    </div>
  );
}

export default App;