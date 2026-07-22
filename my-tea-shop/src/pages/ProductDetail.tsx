import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useCartStore } from "../store/cartStore";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [addedMessage, setAddedMessage] = useState(""); // ← 追加
  const addToCart = useCartStore((s) => s.add);

  useEffect(() => {
    getProduct(id!).then(setProduct);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedMessage("カートに追加しました🌸");

    // 2秒後にメッセージを消す
    setTimeout(() => {
      setAddedMessage("");
    }, 2000);
  };

  if (!product) return <div>読み込み中...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>価格: {product.price}円</p>

      <button onClick={handleAddToCart}>カートに追加</button>

      {addedMessage && (
        <div style={styles.message}>{addedMessage}</div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  message: {
    marginTop: "15px",
    padding: "10px 15px",
    backgroundColor: "#ffe4f0",
    color: "#ff4f8b",
    borderRadius: "10px",
    fontWeight: "bold",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(255, 182, 193, 0.4)",
  },
};
