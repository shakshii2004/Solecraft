import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { success } = useToast();

  // store quantity per product
  const [quantities, setQuantities] = useState({});

  const getQuantity = (id) => quantities[id] || 1;

  const updateQuantity = (id, value) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, value),
    }));
  };

  const handleAddToCart = (shoe) => {
    const qty = getQuantity(shoe.id);

    const cartItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      productId: shoe.id,
      name: shoe.name,
      variant: "Default colour · Standard",
      size: 9,
      quantity: qty,
      price: Number(shoe.price.replace(/[^\d]/g, "")),
      image: shoe.image,
    };

    addToCart(cartItem);
    removeFromWishlist(shoe.id);
    success("Added to cart!");
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold mb-8">Your Wishlist</h1>

        {wishlist.length === 0 ? (
          <p className="text-gray-500">
            Your wishlist is empty. Start adding styles you love ❤️
          </p>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {wishlist.map((shoe) => (
              <div
                key={shoe.id}
                className="bg-white rounded-xl border p-4 hover:shadow-md transition"
              >
                <img
                  src={shoe.image}
                  alt={shoe.name}
                  className="h-40 w-full object-contain cursor-pointer"
                  onClick={() => navigate(`/product/${shoe.id}`)}
                />

                <h2 className="mt-3 font-semibold">{shoe.name}</h2>
                <p className="text-red-600 font-bold">{shoe.price}</p>

                {/* Quantity */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    className="w-8 h-8 border rounded-full cursor-pointer hover:bg-gray-100"
                    onClick={() =>
                      updateQuantity(shoe.id, getQuantity(shoe.id) - 1)
                    }
                  >
                    −
                  </button>
                  <span className="font-semibold">
                    {getQuantity(shoe.id)}
                  </span>
                  <button
                    className="w-8 h-8 border rounded-full cursor-pointer hover:bg-gray-100"
                    onClick={() =>
                      updateQuantity(shoe.id, getQuantity(shoe.id) + 1)
                    }
                  >
                    +
                  </button>
                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    onClick={() => handleAddToCart(shoe)}
                    className="px-3 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-gray-900 transition cursor-pointer"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() =>
                      navigate(`/customize?product=${shoe.id}`)
                    }
                    className="px-3 py-2 rounded-full border text-xs font-semibold hover:border-black transition cursor-pointer"
                  >
                    Customize
                  </button>

                  <button
                    onClick={() => removeFromWishlist(shoe.id)}
                    className="text-xs text-red-500 underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
};

export default Wishlist;
