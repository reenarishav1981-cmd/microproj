import { useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Wireless Headphones", price: 4999, desc: "High quality sound", img: "/p1.jpg" },
  { id: 2, name: "Laptop", price: 59999, desc: "Powerful performance", img: "/p2.jpg" },
  { id: 3, name: "Smartphone", price: 34999, desc: "Latest features", img: "/p3.jpg" },
  { id: 4, name: "Camera", price: 45999, desc: "Capture moments", img: "/p4.jpg" },
];

export default function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return <h2>Not Found</h2>;

  return (
    <div className="product-page">
      <img src={product.img} alt="" />
      <div>
        <h1>{product.name}</h1>
        <p>{product.desc}</p>
        <h2>₹{product.price}</h2>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}