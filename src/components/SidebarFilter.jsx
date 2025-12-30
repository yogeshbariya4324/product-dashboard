import { useState } from "react";

const SidebarFilter = ({ categories, onCategoryChange, onPriceChange }) => {
  const [activeCategory, setActiveCategory] = useState("");
  const [activePrice, setActivePrice] = useState("");

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    onCategoryChange(cat);
  };

  const handlePrice = (label, min, max) => {
    setActivePrice(label);
    onPriceChange(min, max);
  };

  const clearFilters = () => {
    setActiveCategory("");
    setActivePrice("");
    onCategoryChange("");
    onPriceChange(0, Infinity);
  };

  return (
    <div style={styles.sidebar}>
      <h3 style={styles.heading}>🎯 Filters</h3>

      {/* Categories */}
      <div style={styles.section}>
        <h4 style={styles.subHeading}>📂 Categories</h4>

        {categories.map((cat) => (
          <div
            key={cat}
            style={{
              ...styles.option,
              ...(activeCategory === cat ? styles.active : {}),
            }}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Price */}
      <div style={styles.section}>
        <h4 style={styles.subHeading}>💰 Price Range</h4>

        <div
          style={{
            ...styles.option,
            ...(activePrice === "0-500" ? styles.active : {}),
          }}
          onClick={() => handlePrice("0-500", 0, 500)}
        >
          ₹0 – ₹500
        </div>

        <div
          style={{
            ...styles.option,
            ...(activePrice === "500-1000" ? styles.active : {}),
          }}
          onClick={() => handlePrice("500-1000", 500, 1000)}
        >
          ₹500 – ₹1000
        </div>

        <div
          style={{
            ...styles.option,
            ...(activePrice === "1000-5000" ? styles.active : {}),
          }}
          onClick={() => handlePrice("1000-5000", 1000, 5000)}
        >
          ₹1000 – ₹5000
        </div>
      </div>

      {/* Clear */}
      <button style={styles.clearBtn} onClick={clearFilters}>
        ✖ Clear Filters
      </button>
    </div>
  );
};

export default SidebarFilter;

/* ===== Styles ===== */
const styles = {
  sidebar: {
    width: "240px",
    background: "#ffffff",
    padding: "18px",
    borderRadius: "14px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    height: "fit-content",
  },

  heading: {
    margin: "0 0 16px",
    fontSize: "18px",
    fontWeight: "700",
  },

  section: {
    marginBottom: "18px",
  },

  subHeading: {
    marginBottom: "10px",
    fontSize: "14px",
    color: "#555",
  },

  option: {
    padding: "10px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    background: "#f4f6f8",
    marginBottom: "8px",
    transition: "all 0.2s ease",
  },

  active: {
    background: "#1976d2",
    color: "#ffffff",
    fontWeight: "600",
    boxShadow: "0 4px 10px rgba(25,118,210,0.4)",
  },

  clearBtn: {
    width: "100%",
    padding: "10px",
    background: "#ff5252",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "10px",
  },
};
