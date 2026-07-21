import axios from "axios";

export const getProducts = async (keyword: string = "") => {
  const res = await axios.get(`/api/products?keyword=${keyword}`);
  return res.data;
};

export const getProduct = async (id: string | number) => {
  const res = await axios.get(`/api/products/${id}`);
  return res.data;
};
