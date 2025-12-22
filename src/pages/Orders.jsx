import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  
  // Cache metadata
  const ordersCacheRef = useRef(null);
  const cacheTimeRef = useRef(null);
  const isFetchingRef = useRef(false);
  const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes for orders

  // Check if cache is still valid
  const isCacheValid = () => {
    if (!cacheTimeRef.current) return false;
    return Date.now() - cacheTimeRef.current < CACHE_DURATION;
  };

  useEffect(() => {
    setLoading(true);
    fetchOrders();
  }, [location.pathname]);

  const fetchOrders = async (forceRefresh = false) => {
    // If cache is valid and not forcing refresh, use cached data
    if (!forceRefresh && isCacheValid() && ordersCacheRef.current) {
      setOrders(ordersCacheRef.current);
      setLoading(false);
      return;
    }

    // Prevent duplicate simultaneous requests
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;
    setLoading(true);

    try {
      const { data } = await api.get("/order/my");
      const ordersData = data.Allorders || data.orders || [];
      setOrders(ordersData);
      ordersCacheRef.current = ordersData;
      cacheTimeRef.current = Date.now();
    } catch (error) {
      setError("Failed to load orders");
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "text-yellow-700 bg-yellow-100 border border-yellow-200",
      processing: "text-blue-700 bg-blue-100 border border-blue-200",
      shipped: "text-purple-700 bg-purple-100 border border-purple-200",
      delivered: "text-green-700 bg-green-100 border border-green-200",
      cancelled: "text-red-700 bg-red-100 border border-red-200",
    };
    return colors[status] || "text-gray-700 bg-gray-100 border border-gray-200";
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 px-5 pb-16 bg-white min-h-screen flex items-center justify-center">
          <p className="text-gray-900 text-xl">Loading orders...</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">My Orders</h1>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {orders.length === 0 ? (
            <div className="text-center py-16">
              <svg
                className="w-24 h-24 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                No orders yet
              </h2>
              <p className="text-gray-600 mb-6">
                Start shopping to see your orders here
              </p>
              <Link
                to="/collection"
                className="inline-block px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-lg font-semibold transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Link
                  key={order._id}
                  to={`/orders/${order.orderNumber || order.ordernumber}`}
                  className="block bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Order #{order.orderNumber || order.ordernumber}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            order.orderStatus || order.status
                          )}`}
                        >
                          {order.orderStatus || order.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-gray-600 text-sm mt-1">
                        {order.items?.length} item(s)
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        ₹{order.totalAmount?.toFixed(2) || "0.00"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Total Amount</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Orders;
