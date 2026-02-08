import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../utils/supabase";

const Cart = ({ user }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (user) {
      const fetchCart = async () => {
        const { data } = await supabase
          .from("carts")
          .select("*, products(*)")
          .eq("user_id", user.id);
        setCartItems(data || []);
        setTotal(
          data?.reduce(
            (sum, item) => sum + item.quantity * item.products.price,
            0,
          ) || 0,
        );
      };
      fetchCart();
    }
  }, [user]);

  const updateQuantity = async (id, quantity) => {
    if (quantity <= 0) {
      await supabase.from("carts").delete().eq("id", id);
    } else {
      await supabase.from("carts").update({ quantity }).eq("id", id);
    }
    // Re-fetch to update UI
    window.location.reload();
  };

  if (!user) return <p>Please log in to view your cart.</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="card bg-white p-4 mb-4 flex justify-between"
            >
              <div>
                <h2>{item.products.name}</h2>
                <p>${item.products.price} each</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, parseInt(e.target.value))
                  }
                  min="0"
                  className="input input-bordered w-20"
                />
                <button
                  onClick={() => updateQuantity(item.id, 0)}
                  className="btn btn-error"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <p className="text-2xl font-bold">Total: ${total.toFixed(2)}</p>
          <Link to="/checkout" className="btn btn-primary">
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;
