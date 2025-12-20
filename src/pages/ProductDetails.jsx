import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

const parsePrice = (price) => Number(price.replace(/[^\d]/g, "") || 0);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="pt-24 text-center">Product not found</div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    addToCart({
      id: Date.now(),
      productId: product.id,
      name: product.name,
      price: parsePrice(product.price),
      quantity: 1,
      image: product.image,
    });
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 px-6 pb-16 bg-gray-50 min-h-screen">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10">
          <div className="flex-1 bg-white p-6 rounded-3xl shadow">
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-contain"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-gray-600 mt-3">{product.description}</p>

            <p className="text-2xl text-red-600 font-bold mt-5">
              {product.price}
            </p>

            <div className="flex gap-4 mt-6 flex-wrap">
              <button
                onClick={handleAddToCart}
                className="px-6 py-3 rounded-full bg-black text-white"
              >
                Add to Cart
              </button>

              <button
                onClick={() =>
                  isInWishlist(product.id)
                    ? removeFromWishlist(product.id)
                    : addToWishlist(product)
                }
                className="px-6 py-3 rounded-full border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
              >
                {isInWishlist(product.id)
                  ? "Remove from Wishlist"
                  : "Add to Wishlist"}
              </button>
            </div>

            <button
              className="mt-6 text-sm underline"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProductDetails;
