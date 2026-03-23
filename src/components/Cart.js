import { Link } from "react-router-dom";

function Cart({ cartItems, removeFromCart, updateQuantity }) {

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">

      <h1>Giỏ hàng</h1>

      {cartItems.length === 0 ? (
        <p>Giỏ hàng của bạn đang trống</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">

              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{item.price.toLocaleString()} VND</p>

                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, "decrease")}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQuantity(item.id, "increase")}>
                    +
                  </button>
                </div>

                <p className="subtotal">
                  {(item.price * item.quantity).toLocaleString()} VND
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="delete-btn"
              >
                Xóa
              </button>
            </div>
          ))}

          <h2>Tổng tiền: {total.toLocaleString()} VND</h2>

          <Link to="/checkout">
            <button className="checkout-btn">
              Thanh toán
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;