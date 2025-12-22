import { useEffect, useState, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshCart } = useCart();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pollCount, setPollCount] = useState(0);
  const maxPolls = 15; // 30 seconds total (15 polls × 2 seconds)
  const pollIntervalRef = useRef(null);
  const pollCountRef = useRef(0);
  const isPollingStoppedRef = useRef(false);

  useEffect(() => {
    const orderNumber = searchParams.get("orderNumber");

    if (!orderNumber) {
      setError("No order number found in URL. Please check your orders page.");
      setLoading(false);
      return;
    }

    // Function to check payment status
    const checkPaymentStatus = async () => {
      // Stop if polling has been stopped
      if (isPollingStoppedRef.current) {
        return;
      }

      try {
        // Increment poll count
        pollCountRef.current += 1;
        setPollCount(pollCountRef.current);

        // Call the specific order endpoint with orderNumber
        const { data } = await api.get(`/order/${orderNumber}`);

        if (!data.success || !data.order) {
          throw new Error("Unable to fetch order details");
        }

        setOrder(data.order);

        const paymentStatus = data.order.paymentStatus;

        // Check if payment is successful or if it's COD order
        if (
          paymentStatus === "completed" ||
          paymentStatus === "paid" ||
          data.order.paymentMethod === "cod"
        ) {
          // Stop polling
          isPollingStoppedRef.current = true;
          if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
          }

          // Clear the cart after successful payment
          try {
            await api.post("/cart/clear");
            await refreshCart();
          } catch (err) {
            console.error("Error clearing cart:", err);
          }

          setLoading(false);
        } else if (
          paymentStatus === "pending" &&
          pollCountRef.current >= maxPolls
        ) {
          // Max polls reached, show order with pending status
          isPollingStoppedRef.current = true;
          if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
          }
          setLoading(false);
        }
      } catch (err) {
        console.error("Error checking payment status:", err);

        // On error, if we have an order, show it
        if (pollCountRef.current >= maxPolls) {
          isPollingStoppedRef.current = true;
          if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
          }
          setLoading(false);
        }
      }
    };

    // Initial check
    checkPaymentStatus();

    // Poll every 2 seconds for payment confirmation
    pollIntervalRef.current = setInterval(checkPaymentStatus, 2000);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [searchParams, refreshCart]);

  if (loading || !order) {
    return (
      <div className="min-h-screen pt-20 pb-10 bg-white flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          {error ? (
            <>
              <div className="text-red-600 text-6xl mb-4">✕</div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Order Error
              </h1>
              <p className="text-gray-600 mb-6">{error}</p>
              <Link
                to="/orders"
                className="inline-block px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
              >
                View Orders
              </Link>
            </>
          ) : (
            <>
              <div className="mb-6 flex justify-center">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 bg-green-500 rounded-full opacity-25 animate-pulse"></div>
                  <svg
                    className="w-16 h-16 text-green-500 animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Processing Your Order...
              </h1>
              <p className="text-gray-600 mb-4">
                We're confirming your payment. This may take a moment.
              </p>
              <div className="text-sm text-gray-500">
                Attempt {pollCount} of {maxPolls}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  const isPaymentSuccessful =
    order.paymentStatus === "completed" ||
    order.paymentStatus === "paid" ||
    order.paymentMethod === "cod";

  return (
    <div className="min-h-screen pt-20 pb-10 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success/Pending Header */}
        <div className="bg-white rounded-2xl p-8 mb-6 text-center border-2 border-green-500">
          <div className="mb-6 flex justify-center">
            <div className="text-green-500 text-6xl">✓</div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            {isPaymentSuccessful ? "Order Confirmed!" : "Order Placed!"}
          </h1>
          <p className="text-gray-600 text-lg mb-2">
            Thank you for your order. Your order number is:
          </p>
          <p className="text-3xl font-bold text-gray-900 font-mono mb-6">
            #{order.orderNumber}
          </p>
          {!isPaymentSuccessful && (
            <p className="text-sm text-yellow-700 bg-yellow-50 rounded-lg p-3">
              Payment is still being processed. We'll notify you once confirmed.
            </p>
          )}
        </div>

        {/* Order Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Shipping Address */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Shipping Address
            </h2>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">
                {order.shippingAddress?.name || "Name not provided"}
              </p>
              <p>{order.shippingAddress?.street}</p>
              <p>
                {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
                {order.shippingAddress?.zipCode}
              </p>
              <p className="pt-2 border-t border-gray-200">
                Phone: {order.shippingAddress?.phone}
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium text-gray-900">
                  ₹{order.totalAmount?.toFixed(2) || "0.00"}
                </span>
              </div>
              <div className="flex justify-between pb-3 border-b border-gray-200">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium text-gray-900">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-lg text-gray-900">
                  ₹{order.totalAmount?.toFixed(2) || "0.00"}
                </span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Payment Method</p>
                <p className="font-semibold text-gray-900 capitalize">
                  {order.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "Card Payment"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Order Items
          </h2>
          <div className="space-y-4">
            {order.items?.map((item, index) => (
              <div
                key={index}
                className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0"
              >
                <img
                  src={item.image || "/placeholder-shoe.jpg"}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600">
                    Size: {item.size} | SKU: {item.sku}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600">
                      Qty: {item.quantity}
                    </span>
                    <span className="font-semibold text-gray-900">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200 mb-6">
          <h2 className="text-lg font-bold text-blue-900 mb-4">
            What's Next?
          </h2>
          <ul className="space-y-3 text-sm text-blue-800">
            <li className="flex items-start gap-3">
              <span className="text-lg mt-0.5">📧</span>
              <span>A confirmation email has been sent to your email address</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lg mt-0.5">📦</span>
              <span>
                Your order will be processed within 24 hours. You'll receive a
                tracking number via email.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lg mt-0.5">🚚</span>
              <span>
                {order.paymentMethod === "cod"
                  ? "Payment will be collected upon delivery."
                  : "We'll ship your order to the address above."}
              </span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/orders"
            className="flex-1 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-center"
          >
            View All Orders
          </Link>
          <Link
            to="/collection"
            className="flex-1 px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition text-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
