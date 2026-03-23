import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Checkout() {

  const navigate = useNavigate();
  const [bought, setBought] = useState(false);

  const handlePlaceOrder = () => {
    setBought(true);
  };

  return (
    <div className="checkout">
      <h1>Thanh toán</h1>

      <button onClick={handlePlaceOrder} disabled={bought}>
        {bought ? "Đã mua" : "Đặt hàng"}
      </button>

      {bought && (
        <div>
          <p>Mua hàng thành công!</p>
          <button onClick={() => navigate("/")}>
            Về trang chủ
          </button>
        </div>
      )}

    </div>
  );
}

export default Checkout;