import React, { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import SidebarFilter from "../components/SidebarFilter";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  /* 🔍 Search + Category + Price Filter */
  const filteredProducts = products.filter((p) => {
    const matchSearch = search
      ? p.title.toLowerCase().includes(search.toLowerCase())
      : true;

    const matchCategory = selectedCategory
      ? p.category === selectedCategory
      : true;

    const matchPrice =
      p.price >= priceRange.min && p.price <= priceRange.max;

    return matchSearch && matchCategory && matchPrice;
  });

  /* ➕ Add / ✏ Update */
  const handleAddOrUpdate = async (product) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, product);
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id ? { ...p, ...product } : p
        )
      );
    } else {
      const res = await addProduct(product);
      setProducts([...products, res.data]);
    }

    setEditingProduct(null);
    setOpenForm(false);
  };

  /* ✏ Edit */
  const handleEdit = (product) => {
    setEditingProduct(product);
    setOpenForm(true);
  };

  /* 🗑 Delete */
  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={styles.container}>
      {/* ===== Header ===== */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>📦 Product Dashboard</h2>
          <p style={styles.subtitle}>
            Manage products, pricing & categories
          </p>
        </div>

        <button style={styles.addBtn} onClick={() => setOpenForm(true)}>
          + Add Product
        </button>
      </div>

      {/* ===== Search ===== */}
      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search products by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* ===== Content ===== */}
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Sidebar */}
        <SidebarFilter
          categories={[...new Set(products.map((p) => p.category))]}
          onCategoryChange={setSelectedCategory}
          onPriceChange={(min, max) =>
            setPriceRange({ min, max })
          }
        />

        {/* Product List */}
        <div style={{ flex: 1 }}>
          <ProductList
            products={filteredProducts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* ===== Modal Form ===== */}
      {openForm && (
        <ProductForm
          onSubmit={handleAddOrUpdate}
          editingProduct={editingProduct}
          onClose={() => {
            setOpenForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

/* ===== Styles ===== */
const styles = {
  container: {
    padding: "24px",
    background: "#f4f6f8",
    minHeight: "100vh",
  },

  header: {
    background: "#ffffff",
    padding: "16px 20px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700",
  },

  subtitle: {
    margin: 0,
    fontSize: "13px",
    color: "#666",
  },

  addBtn: {
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },

  searchWrap: {
    background: "#ffffff",
    borderRadius: "10px",
    padding: "10px 14px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    width: "320px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
    marginBottom: "16px",
  },

  searchIcon: {
    fontSize: "16px",
    color: "#888",
  },

  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
  },
};

export default Dashboard;
