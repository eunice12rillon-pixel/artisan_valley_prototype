import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { supabase } from "../utils/supabase";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ user, cartItems, total }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [shipping, setShipping] = useState({ address: "", city: "", zip: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });
    if (error) {
      alert(error.message);
    } else {
      // Create order in Supabase (simulate payment success)
      const { data: order } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          total,
          status: "paid",
        })
        .select()
        .single();
      await supabase.from("order_items").insert(
        cartItems.map((item) => ({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.products.price,
        })),
      );
      await supabase.from("carts").delete().eq("user_id", user.id); // Clear cart
      alert("Payment successful!");
      navigate("/profile");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h2>Shipping Info</h2>
      <input
        placeholder="Address"
        value={shipping.address}
        onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
        required
      />
      <input
        placeholder="City"
        value={shipping.city}
        onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
        required
      />
      <input
        placeholder="ZIP"
        value={shipping.zip}
        onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
        required
      />
      <h2>Payment</h2>
      <CardElement className="input input-bordered" />
      <button type="submit" className="btn btn-primary" disabled={!stripe}>
        Pay ${total.toFixed(2)}
      </button>
    </form>
  );
};

const Checkout = ({ user }) => {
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

  if (!user) return <p>Please log in.</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>
      <Elements stripe={stripePromise}>
        <CheckoutForm user={user} cartItems={cartItems} total={total} />
      </Elements>
    </div>
  );
};

export default Checkout;
