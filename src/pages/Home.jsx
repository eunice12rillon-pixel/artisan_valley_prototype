import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "../utils/supabase";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const { data } = await supabase.from("products").select("*").limit(3); // Fetch top 3 products
      setFeaturedProducts(data || []);
    };
    fetchFeatured();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-b from-white to-gray-100"
    >
      <div className="hero bg-primary text-white py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Artisan Alley</h1>
          <p className="text-xl mb-8">
            Discover premium art & craft supplies for your creative journey.
          </p>
          <Link to="/products" className="btn btn-secondary text-black">
            Shop Now
          </Link>
        </div>
      </div>

      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <footer className="footer py-4 text-center">
        <p>&copy; 2023 Artisan Alley. All rights reserved.</p>
      </footer>
    </motion.div>
  );
};

export default Home;
