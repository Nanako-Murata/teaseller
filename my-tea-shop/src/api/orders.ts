import axios from "axios";

export const getMyOrders = async (token: string) => {
  const res = await axios.get("/api/orders/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const createOrder = async (token: string, items: any[]) => {
  const res = await axios.post(
    "/api/orders",
    { items },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};
