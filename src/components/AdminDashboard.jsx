import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image_url: "",
    stock: 0,
  });
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data: prod } = await supabase.from("products").select("*");
      const { data: ord } = await supabase
        .from("orders")
        .select("*, order_items(*), profiles(full_name)");
      setProducts(prod || []);
      setOrders(ord || []);
    };
    fetchData();
  }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("products").insert(newProduct);
    if (error) alert(error.message);
    else {
      setNewProduct({
        name: "",
        price: "",
        description: "",
        category: "",
        image_url: "",
        stock: 0,
      });
      const { data } = await supabase.from("products").select("*");
      setProducts(data || []);
    }
  };

  const updateProduct = async (id, updates) => {
    const { error } = await supabase
      .from("products")
      .update(updates)
      .eq("id", id);
    if (error) alert(error.message);
    else {
      setEditingProduct(null);
      const { data } = await supabase.from("products").select("*");
      setProducts(data || []);
    }
  };

  const deleteProduct = async (id) => {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) alert(error.message);
    else {
      const { data } = await supabase.from("products").select("*");
      setProducts(data || []);
    }
  };

  const updateOrderStatus = async (id, status) => {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);
    if (error) alert(error.message);
    else {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*), profiles(full_name)");
      setOrders(data || []);
    }
  };

  return (
    <div className="admin-panel container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="card bg-white p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
        <form
          onSubmit={addProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            className="input input-bordered"
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                price: parseFloat(e.target.value),
              })
            }
            className="input input-bordered"
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
            className="input input-bordered"
          />
          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
            className="input input-bordered"
          />
          <input
            type="url"
            placeholder="Image URL"
            value={newProduct.image_url}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image_url: e.target.value })
            }
            className="input input-bordered"
          />
          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })
            }
            className="input input-bordered"
          />
          <button type="submit" className="btn btn-primary col-span-2">
            Add Product
          </button>
        </form>
      </div>

      <div className="card bg-white p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Manage Products</h2>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button
                      onClick={() => setEditingProduct(product)}
                      className="btn btn-sm btn-warning mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Edit Product</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProduct(editingProduct.id, editingProduct);
              }}
              className="py-4"
            >
              <input
                type="text"
                value={editingProduct.name}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, name: e.target.value })
                }
                className="input input-bordered w-full mb-2"
                required
              />
              <input
                type="number"
                value={editingProduct.price}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    price: parseFloat(e.target.value),
                  })
                }
                className="input input-bordered w-full mb-2"
                required
              />
              <input
                type="number"
                value={editingProduct.stock}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    stock: parseInt(e.target.value),
                  })
                }
                className="input input-bordered w-full mb-4"
              />
              <div className="modal-action">
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="card bg-white p-6">
        <h2 className="text-2xl font-bold mb-4">Manage Orders</h2>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.profiles?.full_name || "N/A"}</td>
                  <td>${order.total}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value)
                      }
                      className="select select-bordered"
                    >
                      <option value="pending">Pending</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() =>
                        alert(
                          `Order details: ${JSON.stringify(order.order_items)}`,
                        )
                      }
                      className="btn btn-sm btn-info"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
