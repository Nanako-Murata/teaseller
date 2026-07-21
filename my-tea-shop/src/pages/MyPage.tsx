import { useEffect, useState } from "react";
import axios from "axios";
import { useAuthStore } from "../store/authStore";

type Order = {
  id: number;
  price: number;
};

export default function MyPage() {
  const token = useAuthStore((state) => state.token);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!token) return;

    axios
      .get("/api/orders/me", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, [token]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>マイページ</h2>

      <h3>注文履歴</h3>
      {orders.map((o) => (
        <div key={o.id}>
          注文ID: {o.id} / 合計: {o.price}円
        </div>
      ))}
    </div>
  );
}
