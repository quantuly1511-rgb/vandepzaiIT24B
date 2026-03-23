import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Header.css";

function Header({ cartItems, search, setSearch, filter, setFilter }) {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <header className="header">

      <div className="logo">
        <Link to="/"> Shop Mây</Link>
      </div>

      {/* 🔍 search + filter */}
      <div className="header-center">
        <input
          type="text"
          placeholder="Tìm sản phẩm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tất cả</option>
          <option value="24k">24K</option>
          <option value="22k">22K</option>
          <option value="18k">18K</option>
          <option value="14k">14K</option>
          <option value="10k">10K</option>
        </select>
      </div>

      {/* 🔥 menu */}
      <nav>
        <Link to="/">Trang chủ</Link>
        <Link to="/cart">Giỏ hàng ({cartItems.length})</Link>

        {user ? (
          <>
            <span>👋 {user.username}</span>
            <button onClick={handleLogout}>Đăng xuất</button>
          </>
        ) : (
          <>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </>
        )}
      </nav>

    </header>
  );
}

export default Header;