import { useState } from "react";
import { loginAdmin } from "../api/admin";

export default function AdminLogin() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginAdmin(loginId, password);
    alert("管理者ログイン成功");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>管理者ログイン</h2>

      <form onSubmit={submit}>
        <div>
          <label>ログインID：</label>
          <input value={loginId} onChange={(e) => setLoginId(e.target.value)} />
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
