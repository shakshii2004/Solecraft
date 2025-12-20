import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

const formatCurrency = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

const Cart = () => {
  const { items, subtotal, removeItem } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate();

  const shipping = items.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert("Please log in to continue to checkout.");
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      navigate("/collection");
      return;
    }

    alert("Checkout flow is not implemented in this demo project.");
  };

  const handleMoveToWishlist = (item) => {
    addToWishlist({
      id: item.productId,
      name: item.name,
      price: `₹${item.price}`,
      image: item.image,
      description: "",
      category: "",
    });

    removeItem(item.id);
  };

  const isCheckoutDisabled = items.length === 0;

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-gray-50 min-h-screen">
        <section className="max-w-6xl mx-auto">
          <header className="mb-6 text-left">
            <h1 className="text-3xl md:text-4xl font-bold">
              Your Cart
            </h1>
            <p className="text-gray-600 mt-2">
              Review your picks before checkout. You can still tweak sizes and colors on the customize screen.
            </p>
          </header>

          {!isAuthenticated && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs md:text-sm text-amber-900">
              <p>
                You are browsing as a guest.{" "}
                <span className="font-semibold">
                  Log in to save your cart and finish checkout.
                </span>
              </p>
              <button
                className="px-4 py-2 rounded-full bg-amber-900 text-white text-xs font-semibold hover:bg-amber-800 transition"
                onClick={() => navigate("/login")}
              >
                Log in
              </button>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-[3fr,2fr] items-start">
            {/* Items */}
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex gap-4 rounded-2xl bg-white border border-gray-100 p-4 md:p-5 shadow-sm"
                >
                  <div className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between text-left">
                    <div>
                      <h2 className="text-sm md:text-base font-semibold">
                        {item.name}
                      </h2>
                      <p className="mt-1 text-xs md:text-sm text-gray-500">
                        {item.variant}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Size UK {item.size} · Qty {item.quantity}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm md:text-base font-bold text-gray-900">
                        {formatCurrency(item.price * item.quantity)}
                      </span>

                      <div className="flex gap-4 text-xs">
                        <button
                          className="text-blue-600 hover:underline"
                          onClick={() => handleMoveToWishlist(item)}
                        >
                          Move to Wishlist
                        </button>

                        <button
                          className="text-gray-500 hover:text-black underline underline-offset-4"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {items.length === 0 && (
                <p className="text-gray-500 text-sm">
                  Your cart is empty.{" "}
                  <button
                    className="text-black underline underline-offset-4"
                    onClick={() => navigate("/collection")}
                  >
                    Browse the collection
                  </button>
                  .
                </p>
              )}
            </div>

            {/* Summary */}
            <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 text-left">
              <h2 className="text-lg font-semibold mb-4">
                Order summary
              </h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
                </div>
                <div className="border-t border-gray-100 my-3" />
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                className="mt-6 w-full px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 disabled:opacity-60 disabled:cursor-not-allowed transition"
                onClick={handleCheckout}
                disabled={isCheckoutDisabled}
              >
                {isAuthenticated
                  ? "Proceed to checkout"
                  : "Log in to checkout"}
              </button>

              <p className="mt-3 text-[11px] text-gray-500">
                By continuing, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Cart;
