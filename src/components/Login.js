import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username) return alert("Nhập username");

    const user = { username };
    localStorage.setItem("user", JSON.stringify(user));

    navigate("/");
    window.location.reload(); // reload để header cập nhật
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Đăng nhập</h2>

      <input
        placeholder="Nhập username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Đăng nhập</button>
    </div>
  );
}

export default Login;