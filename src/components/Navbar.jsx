// export default function Navbar() {
//   return (
//     <nav className="fixed w-full bg-black/40 backdrop-blur-lg p-4 flex justify-between">
//       <h1 className="text-white font-bold">Brand</h1>
//       <div className="text-white">Menu</div>
//     </nav>
//   );
// }
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ cartCount, setSearch }) {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    setSearch(input);
  };

  return (
    <div className="navbar">
      <h2 onClick={() => navigate("/")}>MyShop</h2>

      <input
        type="text"
        placeholder="Search..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="nav-actions">
        <button onClick={handleSearch}>🔍</button>
        <button className="cart" onClick={() => navigate("/cart")}>
          🛒 {cartCount}
        </button>
      </div>
    </div>
  );
}