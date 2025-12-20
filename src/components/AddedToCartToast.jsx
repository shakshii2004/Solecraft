import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const AddedToCartToast = () => {
  const { lastAdded, setLastAdded, totalCount, subtotal } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(() => setLastAdded(null), 3500);
    return () => clearTimeout(timer);
  }, [lastAdded, setLastAdded]);

  if (!lastAdded) return null;

  return (
    <div className="fixed right-4 bottom-4 z-[60] max-w-sm w-full">
      <div className="rounded-2xl bg-white shadow-xl border border-gray-200 p-4 flex gap-3 items-start text-left">
        <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
          <img
            src={lastAdded.image}
            alt={lastAdded.name}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex-1">
          <p className="text-xs font-semibold text-emerald-600">
            Added to cart
          </p>
          <p className="text-sm font-semibold line-clamp-2">
            {lastAdded.name}
          </p>
          <p className="mt-1 text-[11px] text-gray-500">
            {lastAdded.variant} · Size UK {lastAdded.size} · Qty{" "}
            {lastAdded.quantity}
          </p>

          <p className="mt-2 text-xs text-gray-600">
            Cart: <span className="font-semibold">{totalCount}</span> item
            {totalCount !== 1 ? "s" : ""} · Subtotal{" "}
            <span className="font-semibold">
              ₹{subtotal.toLocaleString("en-IN")}
            </span>
          </p>

          <div className="mt-3 flex gap-2">
            <button
              className="flex-1 px-3 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-gray-900 transition"
              onClick={() => {
                setLastAdded(null);
                navigate("/cart");
              }}
            >
              View cart
            </button>
            <button
              className="px-3 py-2 rounded-full border border-gray-300 text-xs font-semibold hover:border-black transition"
              onClick={() => setLastAdded(null)}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddedToCartToast;


