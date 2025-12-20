import { useState } from "react";

const TrackOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("");

  const handleTrack = () => {
    if (!orderId) {
      setStatus("Please enter a valid Order ID.");
      return;
    }
    setStatus(
      `Order ${orderId} is currently being processed and will be shipped soon.`
    );
  };

  return (
    <div className="pt-28 px-6 md:px-20 min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
      <p className="text-gray-600 mb-8 max-w-2xl">
        Enter your order ID below to view the current status of your purchase.
      </p>

      <div className="max-w-md bg-white border rounded-2xl p-6 hover:shadow-md transition">
        <input
          type="text"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Enter Order ID"
          className="w-full border rounded-lg px-4 py-2 mb-4 outline-none focus:border-black"
        />

        <button
          onClick={handleTrack}
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition"
        >
          Track Order
        </button>

        {status && (
          <p className="mt-4 text-sm text-gray-600 leading-relaxed">
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
