import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => (
  <motion.div
    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    whileHover={{ y: -5 }}
    transition={{ duration: 0.2 }}
  >
    <div className="h-48 overflow-hidden">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-4">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h2>
      <p className="text-2xl font-bold text-primary-700 mb-4">
        ${product.price}
      </p>
      <Link
        to={`/product/${product.id}`}
        className="block w-full bg-secondary-500 hover:bg-secondary-600 text-white text-center py-2 rounded-lg font-semibold transition-colors"
      >
        View Details
      </Link>
    </div>
  </motion.div>
);

export default ProductCard;
