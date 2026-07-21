import axios from "axios";

export const loginAdmin = async (loginId: string, password: string) => {
  const res = await axios.post("/api/admin/login", {
    loginId,
    password,
  });
  return res.data;
};
