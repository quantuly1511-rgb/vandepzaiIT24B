import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!username) return alert("Nhập username");

    const user = { username };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Đăng ký</h2>

      <input
        placeholder="Nhập username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <button onClick={handleRegister}>Đăng ký</button>
    </div>
  );
}

export default Register;