import { useParams, useNavigate } from 'react-router-dom';
import product1 from "../images/Product1.jpg";
import product2 from "../images/product2.png";
import product3 from "../images/product3.png";
import product4 from "../images/product4.jpg";
import product5 from "../images/product5.png";
import product6 from "../images/product6.png";
import product7 from "../images/product7.png";
import product8 from "../images/product8.png";
import product9 from "../images/product9.png";
import product10 from "../images/product10.png";
import product11 from "../images/product11.png";
import product12 from "../images/product12.png";
import '../App.css';
const products = [
 { id: 1, name: 'Bộ trang sức vàng ròng 24k chạm khắc hoa ấn phượng', price: 10000000000, image: product1 },
  { id: 2, name: 'Bộ trang sức vàng 10k đính đá Excellent Cubic Zirconia', price: 2000000000, image: product2 },
  { id: 3, name: 'Bộ trang sức kim cương vàng trắng 10k', price: 1500000000, image: product3 },
  { id: 4, name: 'Bộ trang sức vàng 18k đính đá sapphire xanh', price: 1200000000, image: product4 },
  { id: 5, name: 'Trọn bộ trang sức vàng 24k ', price: 1800000000, image: product5 },
  { id: 6, name: 'Bộ trang sức vàng 24k lá ngọc cành vàng', price: 1400000000, image: product6 },
  { id: 7, name: 'Bộ trang sức cưới vàng 22k', price: 2100000000, image: product7 },
  { id: 8, name: 'Bộ trang sức vàng 18k đính đá cz', price: 1600000000, image: product8 },
  { id: 9, name: 'Bộ trang sức vàng 18k đính đá ruby', price: 1300000000, image: product9 },
  { id: 10, name: 'Bộ trang sức vàng trắng 14k đính đá sapphire đen', price: 1300000000, image: product10 },
  { id: 11, name: 'Bộ trang sức vàng trắng 14k đính đá topaz', price: 1800000000, image: product11 },
  { id: 12, name: 'Bộ trang sức vàng 22k đính ngọc trai south sea', price: 2100000000, image: product12 }
 ];
 
function ProductDetail({ addToCart }) {
 const { id } = useParams();
 const product = products.find((p) => p.id === parseInt(id));
 const navigate = useNavigate();
 const handleAddToCart = () => {
  addToCart(product);
  navigate('/cart');
 };
 return (
  <div className="home">

    <div className="product-list">

      <div className="product-card">

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <h2>{product.name}</h2>

        <p>{product.description}</p>

        <p>{product.price.toLocaleString()} VND</p>

        <button onClick={handleAddToCart} className="add-btn">
          Thêm vào giỏ hàng
        </button>

      </div>

    </div>

  </div>
);
}
export default ProductDetail;

