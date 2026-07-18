import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import products from "./data";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Stats />

      {/* Product section */}
      <section className="products-section">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-subtitle">Our most popular products</p>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id} // unique key prop
              image={product.image}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              rating={product.rating}
              bestseller={product.bestseller}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
