const ProductList = ({ products, onEdit, onDelete }) => {
  if (!products.length) {
    return <p style={{ textAlign: "center" }}>No products found</p>;
  }

  return (
    <div style={styles.grid}>
      {products.map((p) => (
        <div key={p.id} style={styles.card}>
          <img src={p.image} alt={p.title} style={styles.image} />

          <div style={styles.body}>
            <h4 style={styles.title}>{p.title}</h4>

            <div style={styles.meta}>
              <span style={styles.price}>₹ {p.price}</span>
              <span style={styles.rating}>
                ⭐ {p.rating?.rate || "N/A"}
              </span>
            </div>

            <span style={styles.category}>{p.category}</span>

            <div style={styles.actions}>
              <button
                style={styles.editBtn}
                onClick={() => onEdit(p)}
              >
                Edit
              </button>
              <button
                style={styles.deleteBtn}
                onClick={() => onDelete(p.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "16px",
    marginTop: "16px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    overflow: "hidden",
    transition: "transform 0.2s ease",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "contain",
    background: "#f5f5f5",
  },
  body: {
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  title: {
    fontSize: "14px",
    fontWeight: 600,
    height: "36px",
    overflow: "hidden",
  },
  meta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontWeight: "bold",
    color: "#1976d2",
  },
  rating: {
    fontSize: "13px",
    color: "#555",
  },
  category: {
    fontSize: "12px",
    background: "#e3f2fd",
    color: "#1976d2",
    padding: "4px 8px",
    borderRadius: "6px",
    alignSelf: "flex-start",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "8px",
  },
  editBtn: {
    flex: 1,
    marginRight: "6px",
    padding: "6px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#ff9800",
    color: "#fff",
  },
  deleteBtn: {
    flex: 1,
    padding: "6px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#f44336",
    color: "#fff",
  },
};

export default ProductList;
