// export default function Products() {
//   return (
//     <section className="p-10 grid grid-cols-3 gap-6">
//       {[1,2,3].map((item) => (
//         <div key={item} className="bg-gray-800 p-5 rounded-xl hover:scale-105 transition">
//           <h2 className="text-white">Product {item}</h2>
//         </div>
//       ))}
//     </section>
//   );
// }

import { useNavigate } from "react-router-dom";
import { useState } from "react";

const products = [
  { id: 1, name: "Wireless Headphones", price: 4999, img: "/p1.png" },
  { id: 2, name: "Laptop", price: 59999, img: "/p2.png" },
  { id: 3, name: "Smartphone", price: 34999, img: "/p3.png" },
  { id: 4, name: "Camera", price: 45999, img: "/p4.png" },
];

export default function Products({ addToCart }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products">
      <h2>Featured Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filtered.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.img} alt={p.name} onClick={() => navigate(`/product/${p.id}`)} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}