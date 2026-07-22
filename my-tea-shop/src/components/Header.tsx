import { Link, useNavigate } from "react-router-dom";

export type HeaderProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Header({ isLoggedIn, setIsLoggedIn }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header style={styles.header}>
      {/* ★ ロゴを Link に変更して Home に遷移できるようにした */}
      <Link to="/" style={styles.logo}>
        🍃 Tea Seller
      </Link>
      <Link to="/cart">🛒 カートを見る</Link>



      <nav style={styles.nav}>
        {!isLoggedIn && (
          <>
            <Link to="/login" style={styles.link}>
              ログイン
            </Link>
            <Link to="/register" style={styles.link}>
              新規登録
            </Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link to="/mypage" style={styles.link}>
              マイページ
            </Link>
            <button onClick={handleLogout} style={styles.logoutButton}>
              ログアウト
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#fff0f7", // 淡いピンク
    boxShadow: "0 3px 10px rgba(255, 182, 193, 0.3)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#ff7fa8",
  },
  nav: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "#ff4f8b",
    fontWeight: "bold",
    padding: "8px 12px",
    backgroundColor: "#ffe6f0",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(255, 182, 193, 0.3)",
  },
  logoutButton: {
    padding: "8px 12px",
    backgroundColor: "#ff9ecb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(255, 182, 193, 0.4)",
  },
};
