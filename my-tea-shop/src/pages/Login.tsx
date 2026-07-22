import { useState } from "react";
import { useNavigate } from "react-router-dom";

export type LoginProps = {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Login({ setIsLoggedIn }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const token = await response.text();
        localStorage.setItem("jwt", token);

        setIsLoggedIn(true); // ★ ログイン状態を更新
        navigate("/mypage");
      } else {
        setError("メールアドレスまたはパスワードが違います");
      }
    } catch (err) {
      setError("通信エラーが発生しました");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>ログイン</h2>

      <div>
        <label>メールアドレス</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@example.com"
        />
      </div>

      <div>
        <label>パスワード</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
      </div>

      <button onClick={handleLogin}>ログイン</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
