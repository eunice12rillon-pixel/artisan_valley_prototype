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
        if (data) {
          setCartCount(data.reduce((sum, item) => sum + item.quantity, 0));
        }
      };
      fetchCart();
    }
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-primary-700 hover:text-primary-800 transition-colors"
          >
            Artisan Alley
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary-700 px-3 py-2 rounded-md font-medium transition-colors"
            >
              Products
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-primary-700 px-3 py-2 rounded-md font-medium transition-colors"
                >
                  Profile
                </Link>

                {role === "admin" && (
                  <Link
                    to="/admin"
                    className="text-gray-700 hover:text-primary-700 px-3 py-2 rounded-md font-medium transition-colors"
                  >
                    Admin
                  </Link>
                )}

                {/* Cart with Badge */}
                <Link
                  to="/cart"
                  className="relative text-gray-700 hover:text-primary-700 px-3 py-2 rounded-md font-medium transition-colors"
                >
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent-500 text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-accent-500 hover:bg-accent-600 text-black px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-secondary-500 hover:bg-secondary-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-accent-500 hover:bg-accent-600 text-black px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
