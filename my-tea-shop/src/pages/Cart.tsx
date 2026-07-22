import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  if (items.length === 0) {
    return <div style={{ padding: "20px" }}>カートは空です🌸</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 カート</h2>

      {items.map((item) => (
        <div key={item.id} style={styles.item}>
          <img src={item.imageUrl} style={styles.image} />

          <div>
            <p>{item.name}</p>
            <p>{item.price}円 × {item.quantity}</p>
          </div>

          <button onClick={() => remove(item.id)}>削除</button>
        </div>
      ))}

      <button onClick={clear} style={styles.clearButton}>
        カートを空にする
      </button>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    gap: "12px",
    marginBottom: "15px",
    alignItems: "center",
  },
  image: {
    width: "60px",
    height: "60px",
    borderRadius: "10px",
    objectFit: "cover"as const,
  },
  clearButton: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#ff9ecb",
    borderRadius: "10px",
    color: "white",
    border: "none",
  },
};
