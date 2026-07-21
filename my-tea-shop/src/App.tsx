import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MyPage from "./pages/MyPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="logo">Tea Seller</div>

        <nav className="nav">
          <Link to="/">ホーム</Link>
          <Link to="/login">ログイン</Link>
          <Link to="/mypage">マイページ</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/mypage" element={<MyPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
