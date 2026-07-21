import { useState } from "react";
import { loginCustomer } from "../api/customer";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const setToken = useAuthStore((s) => s.setToken);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const data = await loginCustomer(email, password);
      setToken(data.token);     // ← Zustand に保存
      navigate("/mypage");      // ← ログイン後に遷移
    } catch (err) {
      console.error(err);
      alert("ログインに失敗しました");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>ログイン</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>メール：</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>パスワード：</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">ログイン</button>
      </form>
    </div>
  );
}
