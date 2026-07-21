import { useState } from "react";

export default function EditProfile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("更新:", { name, email });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>会員情報編集</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>名前：</label>
          <input
            type="text"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>メール：</label>
          <input
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />
        </div>

        <button type="submit">更新する</button>
      </form>
    </div>
  );
}
