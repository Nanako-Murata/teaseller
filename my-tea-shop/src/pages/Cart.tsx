import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const items = useCartStore((s) => s.items);

  return (
    <div style={{ padding: "20px" }}>
      <h2>カート</h2>

      {items.length === 0 && <p>カートは空です</p>}

      <ul>
        {items.map((item, i) => (
          <li key={i}>
            {item.name} / {item.price}円 / 数量: {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}
