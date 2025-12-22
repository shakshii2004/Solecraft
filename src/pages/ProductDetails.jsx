import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { useProduct } from "../context/ProductContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { success, error: toastError } = useToast();
  const { fetchProductById } = useProduct();

  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      const productData = await fetchProductById(id);
      setProduct(productData);
      
      if (productData.variants && productData.variants.length > 0) {
        setSelectedVariant(productData.variants[0]);
      }
      setSelectedImage(0);
      setQuantity(1);
    } catch (error) {
      console.error("Error fetching product:", error);
      setError("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!selectedVariant) {
      toastError("Please select a size");
      return;
    }

    if (quantity > selectedVariant.stock) {
      toastError(`Only ${selectedVariant.stock} items available in stock`);
      return;
    }

    try {
      setAddingToCart(true);
      
      // Build customizations object
      const customizations = {};
      if (selectedColor) customizations.color = selectedColor;
      if (selectedMaterial) customizations.material = selectedMaterial;
      
      const result = await addToCart(selectedVariant.sku, quantity, customizations);
      
      if (result.success) {
        success("Added to cart successfully!");
        setQuantity(1);
        setSelectedColor("");
        setSelectedMaterial("");
      } else {
        toastError(result.message);
      }
    } catch (err) {
      toastError("Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-24 px-6 pb-16 bg-gray-50 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Loading product...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="pt-24 px-6 pb-16 bg-gray-50 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 mb-4">{error || "Product not found"}</p>
            <button
              onClick={() => navigate("/collection")}
              className="px-6 py-2 bg-black text-white rounded-lg"
            >
              Back to Collection
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const images = product.imageUrl || product.media || [product.image];
  const currentPrice = selectedVariant?.price || product.price || 0;

  return (
    <>
      <Navbar />

      <main className="pt-24 px-4 sm:px-5 md:px-8 lg:px-10 pb-16 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 text-gray-600 hover:text-gray-900 flex items-center gap-2 text-xs sm:text-sm transition cursor-pointer"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
            {/* Images */}
            <div className="space-y-3 sm:space-y-4">
              <div className="aspect-square rounded-lg sm:rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={images[selectedImage] || "/placeholder-shoe.jpg"}
                  alt={product.title || product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square rounded-lg overflow-hidden bg-gray-100 border-2 transition-all text-xs ${
                        selectedImage === idx
                          ? "border-black ring-2 ring-black ring-offset-2"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title || product.name} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              {product.brand && (
                <p className="text-gray-900 font-semibold mb-2 uppercase text-xs tracking-wide">
                  {product.brand}
                </p>
              )}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.title || product.name}
              </h1>

              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                ₹{currentPrice.toFixed(2)}
              </p>

              {product.description && (
                <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>
              )}

              {/* Size Selection */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Select Size
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.sku}
                        onClick={() => {
                          setSelectedVariant(variant);
                          setQuantity(1);
                        }}
                        disabled={variant.stock === 0}
                        className={`py-2 px-3 rounded-lg border-2 font-semibold text-sm transition-all cursor-pointer ${
                          selectedVariant?.sku === variant.sku
                            ? "bg-black text-white border-black"
                            : variant.stock === 0
                            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                            : "bg-white text-gray-900 border-gray-300 hover:border-black"
                        }`}
                      >
                        {variant.size}
                        {variant.stock === 0 && (
                          <span className="text-xs block">OOS</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Customization */}
              {product.customizationOptions?.colors && product.customizationOptions.colors.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Color (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.customizationOptions.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all cursor-pointer ${
                          selectedColor === color.name
                            ? "bg-black text-white border-black"
                            : "bg-white text-gray-900 border-gray-300 hover:border-black"
                        }`}
                      >
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Material Customization */}
              {product.customizationOptions?.materials && product.customizationOptions.materials.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Material (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.customizationOptions.materials.map((material) => (
                      <button
                        key={material.name}
                        onClick={() => setSelectedMaterial(material.name)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all cursor-pointer ${
                          selectedMaterial === material.name
                            ? "bg-black text-white border-black"
                            : "bg-white text-gray-900 border-gray-300 hover:border-black"
                        }`}
                      >
                        {material.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() =>
                      setQuantity(
                        Math.min(
                          selectedVariant?.stock || 10,
                          quantity + 1
                        )
                      )
                    }
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={addingToCart || !selectedVariant || selectedVariant.stock === 0}
                className="w-full px-6 py-3 rounded-full bg-black text-white font-semibold hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition mb-4 cursor-pointer"
              >
                {addingToCart ? "Adding..." : "Add to Cart"}
              </button>

              {/* Wishlist Toggle */}
              <button
                onClick={() =>
                  isInWishlist(product._id || id)
                    ? removeFromWishlist(product._id || id)
                    : addToWishlist({
                        id: product._id || id,
                        name: product.title || product.name,
                        price: `₹${currentPrice}`,
                        image: images[0],
                        description: product.description || "",
                        category: product.category || "",
                      })
                }
                className={`w-full px-6 py-3 rounded-full border-2 font-semibold transition cursor-pointer ${
                  isInWishlist(product._id || id)
                    ? "bg-red-50 border-red-500 text-red-600 hover:bg-red-100"
                    : "bg-white border-gray-300 text-gray-900 hover:border-gray-400"
                }`}
              >
                {isInWishlist(product._id || id)
                  ? "❤ Remove from Wishlist"
                  : "🤍 Add to Wishlist"}
              </button>

              {/* Stock Status */}
              {selectedVariant && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    {selectedVariant.stock > 0 ? (
                      <span className="text-green-600 font-semibold">
                        ✓ {selectedVariant.stock} in stock
                      </span>
                    ) : (
                      <span className="text-red-600 font-semibold">
                        Out of stock
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProductDetails;
