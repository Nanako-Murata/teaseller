import axios from "axios";

export const loginCustomer = async (email: string, password: string) => {
  const res = await axios.post("/api/customer/login", {
    email,
    password,
  });
  return res.data;
};

export const getCustomerMe = async (token: string) => {
  const res = await axios.get("/api/customer/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateCustomerMe = async (
  token: string,
  data: { name?: string; email?: string }
) => {
  const res = await axios.put("/api/customer/me", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
