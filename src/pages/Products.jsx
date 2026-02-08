import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      let query = supabase.from("products").select("*");
      if (search) query = query.ilike("name", `%${search}%`);
      if (category) query = query.eq("category", category);
      const { data } = await query;
      setProducts(data);
    };
    fetchProducts();
  }, [search, category]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Art & Craft Supplies</h1>
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search products..."
          className="search-bar flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-dropdown"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Paints">Paints</option>
          <option value="Brushes">Brushes</option>
          {/* Add more categories */}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
