import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import { getUser, logout } from "./api";
import Home from "./pages/Home";
import Masters from "./pages/Masters";
import MasterPage from "./pages/MasterPage";
import Checkout from "./pages/Checkout";
import Bookings from "./pages/Bookings";
import { Login, Register } from "./pages/Auth";

function Header() {
  const user = getUser();
  const navigate = useNavigate();
  return (
    <header className="header">
      <Link to="/" className="logo">BEAUTY HUB</Link>
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/masters">Мастера</Link>
        <Link to="/bookings">Мои записи</Link>
      </nav>
      {user ? (
        <button className="btn light" onClick={() => { logout(); navigate("/"); }}>
          {user.full_name.split(" ")[0]} · Выйти
        </button>
      ) : (
        <Link to="/login" className="btn">Войти</Link>
      )}
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/masters" element={<Masters />} />
          <Route path="/masters/:id" element={<MasterPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
