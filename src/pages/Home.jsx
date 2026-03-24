import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Footer from "../components/Footer";



export default function Home({ addToCart, cart }) {
  return (
    <>
      <Navbar cartCount={cart.length} />
      <Hero />
      <Products addToCart={addToCart} />
      <Footer />
    </>
  );
}