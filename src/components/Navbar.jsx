import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

const Navbar = ({ user, role }) => {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user) {
      const fetchCart = async () => {
        const { data } = await supabase
          .from("carts")
          .select("quantity")
          .eq("user_id", user.id);
        setCartCount(data.reduce((sum, item) => sum + item.quantity, 0));
      };
      fetchCart();
    }
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="navbar bg-white p-4">
      <div className="flex-1">
        <Link to="/" className="artisan-logo">
          Artisan Alley
        </Link>
      </div>
      <div className="flex-none">
        <Link to="/products" className="btn btn-ghost">
          Products
        </Link>
        {user ? (
          <>
            <Link to="/profile" className="btn btn-ghost">
              Profile
            </Link>
            {role === "admin" && (
              <Link to="/admin" className="btn btn-ghost">
                Admin
              </Link>
            )}
            <div className="cart-icon">
              <Link to="/cart" className="btn btn-ghost">
                Cart
              </Link>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
            <Link to="/signup" className="btn btn-secondary">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
