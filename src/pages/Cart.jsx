import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

const Cart = () => {
  const { cart, decreaseQuantity, removeItem, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate();
  const { error } = useToast();

  const items = cart?.items || [];
  const subtotal = cart?.totalAmount || 0;
  const shipping = 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      error("Please log in to continue to checkout.");
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      navigate("/collection");
      return;
    }

    navigate("/checkout");
  };

  const handleMoveToWishlist = async (item) => {
    addToWishlist({
      id: item._id || item.productId,
      name: item.title,
      price: `₹${item.price}`,
      image: item.image,
      description: "",
      category: "",
    });

    await removeItem(item.sku);
  };

  const handleRemoveItem = async (sku) => {
    await removeItem(sku);
  };

  const handleDecreaseQuantity = async (sku) => {
    await decreaseQuantity(sku);
  };

  const isCheckoutDisabled = items.length === 0 || loading;

  if (loading && !cart) {
    return (
      <>
        <Navbar />
        <main className="pt-24 px-5 pb-16 bg-gray-50 min-h-screen flex items-center justify-center">
          <p className="text-gray-600">Loading cart...</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-24 px-4 sm:px-5 md:px-8 lg:px-10 pb-16 bg-gray-50 min-h-screen">
        <section className="max-w-6xl mx-auto">
          <header className="mb-6 text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Your Cart</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Review your picks before checkout. Adjust quantities or remove items as needed.
            </p>
          </header>

          {!isAuthenticated && (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs md:text-sm text-amber-900">
              <p>
                You are browsing as a guest.{" "}
                <span className="font-semibold">
                  Log in to save your cart and finish checkout.
                </span>
              </p>
              <button
                className="px-4 py-2 rounded-full bg-amber-900 text-white text-xs font-semibold hover:bg-amber-800 transition whitespace-nowrap"
                onClick={() => navigate("/login")}
              >
                Log in
              </button>
            </div>
          )}

          <div className="grid gap-6 lg:gap-8 lg:grid-cols-[3fr,2fr] items-start">
            {/* Items */}
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.sku}
                  className="flex gap-3 sm:gap-4 rounded-lg sm:rounded-2xl bg-white border border-gray-100 p-3 sm:p-4 md:p-5 shadow-sm"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0 rounded-lg sm:rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image || "/placeholder-shoe.jpg"}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between text-left min-w-0">
                    <div>
                      <h2 className="text-xs sm:text-sm md:text-base font-semibold truncate">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs text-gray-500">
                        Size: {item.size} UK
                      </p>
                      {/* Display Customizations */}
                      {item.customizations && (
                        <div className="mt-1 space-y-1">
                          {item.customizations.color && (
                            <p className="text-xs text-gray-600">
                              Color: <span className="font-medium">{item.customizations.color}</span>
                            </p>
                          )}
                          {item.customizations.material && (
                            <p className="text-xs text-gray-600">
                              Material: <span className="font-medium">{item.customizations.material}</span>
                            </p>
                          )}
                        </div>
                      )}
                      <p className="mt-2 text-xs text-gray-600 font-medium">
                        ₹{item.price.toFixed(2)} × {item.quantity} = ₹
                        {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDecreaseQuantity(item.sku)}
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 text-xs cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 text-xs cursor-pointer"
                          disabled
                        >
                          +
                        </button>
                      </div>

                      <div className="flex gap-4 text-xs">
                        <button
                          className="text-blue-600 hover:underline cursor-pointer"
                          onClick={() => handleMoveToWishlist(item)}
                        >
                          Move to Wishlist
                        </button>

                        <button
                          className="text-gray-500 hover:text-black underline underline-offset-4 cursor-pointer"
                          onClick={() => handleRemoveItem(item.sku)}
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
                    className="text-black underline underline-offset-4 cursor-pointer"
                    onClick={() => navigate("/collection")}
                  >
                    Browse the collection
                  </button>
                  .
                </p>
              )}
            </div>

            {/* Summary */}
            <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6 text-left sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Order summary</h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-gray-100 my-3" />
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                className="mt-6 w-full px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition"
                onClick={handleCheckout}
                disabled={isCheckoutDisabled}
              >
                {!isAuthenticated
                  ? "Log in to checkout"
                  : items.length === 0
                  ? "Cart is empty"
                  : "Proceed to checkout"}
              </button>

              <p className="mt-3 text-[11px] text-gray-500">
                By continuing, you agree to our Terms & Conditions and Privacy
                Policy.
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
