import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => (
  <motion.div
    className="product-card card bg-white shadow-lg p-4"
    whileHover={{ scale: 1.05 }}
  >
    <img
      src={product.image_url}
      alt={product.name}
      className="product-image w-full h-48 object-cover"
    />
    <h2 className="text-xl font-bold">{product.name}</h2>
    <p>${product.price}</p>
    <Link to={`/product/${product.id}`} className="btn btn-primary">
      View Details
    </Link>
  </motion.div>
);

export default ProductCard;
