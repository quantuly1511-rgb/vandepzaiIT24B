import { Link } from "react-router-dom";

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

import "../App.css";

const products = [
  { id: 1, name: "Bộ trang sức vàng ròng 24k chạm khắc hoa ấn phượng", price: 10000000000, image: product1, type: "24k" },
  { id: 2, name: "Bộ trang sức vàng 10k đính đá Excellent Cubic Zirconia", price: 2000000000, image: product2, type: "10k" },
  { id: 3, name: "Bộ trang sức kim cương vàng trắng 10k", price: 1500000000, image: product3, type: "10k" },
  { id: 4, name: "Bộ trang sức vàng 18k đính đá sapphire xanh", price: 1200000000, image: product4, type: "18k" },
  { id: 5, name: "Trọn bộ trang sức vàng 24k", price: 1800000000, image: product5, type: "24k" },
  { id: 6, name: "Bộ trang sức vàng 24k lá ngọc cành vàng", price: 1400000000, image: product6, type: "24k" },
  { id: 7, name: "Bộ trang sức cưới vàng 22k", price: 2100000000, image: product7, type: "22k" },
  { id: 8, name: "Bộ trang sức vàng 18k đính đá cz", price: 1600000000, image: product8, type: "18k" },
  { id: 9, name: "Bộ trang sức vàng 18k đính đá ruby", price: 1300000000, image: product9, type: "18k" },
  { id: 10, name: "Bộ trang sức vàng trắng 14k đính đá sapphire đen", price: 1300000000, image: product10, type: "14k" },
  { id: 11, name: "Bộ trang sức vàng trắng 14k đính đá topaz", price: 1800000000, image: product11, type: "14k" },
  { id: 12, name: "Bộ trang sức vàng 22k đính ngọc trai south sea", price: 2100000000, image: product12, type: "22k" }
];

function Home({ search, filter }) {

  const filteredProducts = products.filter((product) => {

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all" || product.type === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="home">
      <h1>SẢN PHẨM TRANG SỨC VÀNG</h1>

      <div className="product-list">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>{product.price.toLocaleString()} VND</p>

            <Link to={`/products/${product.id}`}>
              <button>Xem chi tiết</button>
            </Link>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;