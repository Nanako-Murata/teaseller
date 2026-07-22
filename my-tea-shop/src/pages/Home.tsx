import { Link } from "react-router-dom";

export default function Home() {
  const newItems = [
    { id: 1, name: "桜ほうじ茶", price: 980 },
    { id: 2, name: "ゆめかわ抹茶ラテ", price: 1200 },
    { id: 3, name: "桃の香り緑茶", price: 850 },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🍃 Tea Seller へようこそ</h1>
        <p style={styles.subtitle}>ほっとするお茶を、あなたの毎日に。🌸</p>

        <h2 style={styles.sectionTitle}>✨ 新作商品 ✨</h2>

        <div style={styles.items}>
          {newItems.map((item) => (
            <div key={item.id} style={styles.itemCard}>
              <div style={styles.itemName}>{item.name}</div>
              <div style={styles.itemPrice}>{item.price}円</div>
              <Link to={`/products/${item.id}`} style={styles.buyButton}>
                詳しく見る
              </Link>


            </div>
          ))}
        </div>

        <div style={styles.buttons}>
          <Link to="/login" style={styles.button}>
            ログイン
          </Link>
          <Link to="/register" style={styles.buttonSecondary}>
            新規登録
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "60px",
  },
  card: {
    width: "480px",
    padding: "35px",
    borderRadius: "20px",
    backgroundColor: "#fff7fb",
    boxShadow: "0 4px 14px rgba(255, 182, 193, 0.35)",
    textAlign: "center",
  },
  title: {
    fontSize: "26px",
    color: "#ff7fa8",
    marginBottom: "15px",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "25px",
  },
  sectionTitle: {
    fontSize: "20px",
    color: "#ff4f8b",
    marginBottom: "15px",
    fontWeight: "bold",
  },
  items: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "25px",
  },
  itemCard: {
    backgroundColor: "#ffe6f0",
    padding: "15px",
    borderRadius: "14px",
    boxShadow: "0 3px 8px rgba(255, 182, 193, 0.3)",
  },
  itemName: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ff4f8b",
  },
  itemPrice: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "10px",
  },
  buyButton: {
    padding: "8px 12px",
    backgroundColor: "#ff9ecb",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 2px 6px rgba(255, 182, 193, 0.4)",
  },
  buttons: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "20px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#ff9ecb",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "bold",
    boxShadow: "0 3px 8px rgba(255, 182, 193, 0.4)",
  },
  buttonSecondary: {
    padding: "12px",
    backgroundColor: "#ffe6f0",
    color: "#ff4f8b",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "bold",
    boxShadow: "0 3px 8px rgba(255, 182, 193, 0.3)",
  },
};
