// import ThreeDModel from "./ThreeDModel";

// export default function Hero() {
//   return (
//     <section className="h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
//       <div className="text-center">
//         <h1 className="text-5xl text-white font-bold">
//           Future of Shopping
//         </h1>
//         <p className="text-gray-400 mt-4">
//           Experience premium 3D UI
//         </p>
//       </div>

//       <ThreeDModel />
//     </section>
//   );
// }
export default function Hero() {
  return (
    <div className="hero">
      <img src="/banner.png" alt="banner" className="banner-img" />

      <div className="hero-text">
        <h1>Big Sale is Live 🔥</h1>
        <p>Up to 50% OFF on all products</p>
        <button>Shop Now</button>
      </div>
    </div>
  );
}