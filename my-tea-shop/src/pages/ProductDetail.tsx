import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useCartStore } from "../store/cartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const addToCart = useCartStore((s) => s.add);

  useEffect(() => {
    getProduct(id!).then(setProduct);
  }, [id]);

  if (!product) {
    return <div style={{ textAlign: "center", marginTop: "40px" }}>読み込み中…🌸</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={product.imageUrl} alt={product.name} style={styles.image} />

        <h2 style={styles.name}>{product.name}</h2>

        <p style={styles.category}>カテゴリ：{product.category}</p>
        <p style={styles.origin}>産地：{product.origin}</p>

        <p style={styles.price}>{product.price}円</p>

        <p style={styles.description}>{product.description}</p>

        <p style={styles.stock}>在庫：{product.stock}</p>

        <button style={styles.cartButton} onClick={() => addToCart(product)}>
          🛒 カートに追加
        </button>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
  },
  card: {
    width: "420px",
    padding: "25px",
    borderRadius: "20px",
    backgroundColor: "#fff7fb",
    boxShadow: "0 4px 14px rgba(255, 182, 193, 0.35)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "16px",
    marginBottom: "20px",
    boxShadow: "0 3px 10px rgba(255, 182, 193, 0.3)",
  },
  name: {
    fontSize: "24px",
    color: "#ff7fa8",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  category: {
    fontSize: "14px",
    color: "#ff4f8b",
    marginBottom: "5px",
  },
  origin: {
    fontSize: "14px",
    color: "#ff4f8b",
    marginBottom: "15px",
  },
  price: {
    fontSize: "20px",
    color: "#555",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  description: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "20px",
  },
  stock: {
    fontSize: "14px",
    color: "#777",
    marginBottom: "20px",
  },
  cartButton: {
    padding: "12px 20px",
    backgroundColor: "#ff9ecb",
    color: "white",
    borderRadius: "12px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 3px 8px rgba(255, 182, 193, 0.4)",
  },
};
