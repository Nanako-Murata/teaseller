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
    <nav>
      {isLoggedIn ? (
        <button onClick={handleLogout}>ログアウト</button>
      ) : (
        <>
          <Link to="/login">ログイン</Link>
          <Link to="/register">新規会員登録</Link>
        </>
      )}
    </nav>
  );
}
