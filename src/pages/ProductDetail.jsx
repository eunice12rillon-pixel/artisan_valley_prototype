import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../utils/supabase";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();
      if (error) {
        console.error("Error fetching product:", error);
        alert("Product not found!");
      } else {
        setProduct(data);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      alert("Please log in to add items to your cart.");
      return;
    }
    try {
      // Upsert to handle adding or updating quantity
      const { error } = await supabase
        .from("carts")
        .upsert(
          { user_id: user.id, product_id: id, quantity: parseInt(quantity) },
          { onConflict: "user_id,product_id" },
        );
      if (error) throw error;
      alert("Added to cart successfully!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4 flex justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto p-4">
        <p className="error-message">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image_url}
            alt={product.name}
            className="product-image w-full max-w-md mx-auto"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-lg mb-4">{product.description}</p>
          <p className="text-2xl font-semibold mb-4">${product.price}</p>
          <div className="flex items-center gap-4 mb-4">
            <label htmlFor="quantity" className="text-lg">
              Quantity:
            </label>
            <input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, parseInt(e.target.value) || 1))
              }
              min="1"
              className="input input-bordered w-20"
            />
          </div>
          <button
            onClick={addToCart}
            className="btn btn-primary w-full md:w-auto"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
