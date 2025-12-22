import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api/axios";

const OrderDetail = () => {
  const { ordernumber } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrder();
  }, [ordernumber]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/order/${ordernumber}`);
      setOrder(data.order);
    } catch (error) {
      setError("Failed to load order details");
      console.error("Error fetching order:", error);
    } finally {
      setLoading(false);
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
          <p className="text-gray-600">Loading order details...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <main className="pt-24 px-5 pb-16 bg-white min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 mb-4">{error || "Order not found"}</p>
            <button
              onClick={() => navigate("/orders")}
              className="px-6 py-2 bg-black text-white rounded-lg"
            >
              Back to Orders
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Order #{order.orderNumber || order.ordernumber}
            </h1>
            <button
              onClick={() => navigate("/orders")}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back
            </button>
          </div>

          {/* Order Status */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                    order.orderStatus || order.status
                  )}`}
                >
                  {order.orderStatus || order.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment Status</p>
                <p className="text-lg font-semibold text-gray-900 capitalize">
                  {order.paymentStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 pb-4 border-b border-gray-200 last:border-0"
                >
                  <div className="w-20 h-20 rounded-lg bg-gray-100 shrink-0 flex items-center justify-center">
                    <img
                      src={item.image || "/placeholder-shoe.jpg"}
                      alt={item.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">Size: {item.size}</p>
                    {/* Display Customizations */}
                    {item.customizations && (
                      <div className="mt-1 space-y-1">
                        {item.customizations.color && (
                          <p className="text-sm text-gray-600">
                            Color: <span className="font-medium">{item.customizations.color}</span>
                          </p>
                        )}
                        {item.customizations.material && (
                          <p className="text-sm text-gray-600">
                            Material: <span className="font-medium">{item.customizations.material}</span>
                          </p>
                        )}
                      </div>
                    )}
                    <p className="text-sm font-medium text-gray-900 mt-2">
                      ₹{item.price.toFixed(2)} × {item.quantity} = ₹
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Shipping Address
            </h2>
            {order.shippingAddress && (
              <div className="text-gray-700 space-y-1">
                <p className="font-semibold">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.line1}</p>
                <p>
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state} {order.shippingAddress.zip}
                </p>
                <p className="mt-3">
                  <strong>Phone:</strong> {order.shippingAddress.phone}
                </p>
                {order.shippingAddress.additionalphone && (
                  <p>
                    <strong>Alt Phone:</strong>{" "}
                    {order.shippingAddress.additionalphone}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>₹{order.subtotal?.toFixed(2) || "0.00"}</span>
              </div>
              {order.shippingCost > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>₹{order.shippingCost?.toFixed(2) || "0.00"}</span>
                </div>
              )}
              {order.tax > 0 && (
                <div className="flex justify-between text-gray-700">
                  <span>Tax</span>
                  <span>₹{order.tax?.toFixed(2) || "0.00"}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                <span>Total Amount</span>
                <span>₹{order.totalAmount?.toFixed(2) || "0.00"}</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Payment Method:</strong> {order.paymentMethod}
              </p>
              {order.paymentId && (
                <p className="text-sm text-gray-700 mt-2">
                  <strong>Payment ID:</strong> {order.paymentId}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default OrderDetail;
