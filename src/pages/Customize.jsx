import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import shoe from "../assets/shoe.png";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const colorOptions = [
  {
    id: "midnight",
    label: "Midnight Black",
    hex: "#020617",
    // deep black but keep shoe details visible
    filter: "grayscale(1) brightness(0.34) contrast(1.7)",
  },
  {
    id: "ice",
    label: "Ice White",
    hex: "#e5e7eb",
    // soft off‑white; keep panel shading
    filter: "saturate(0.1) brightness(1.15) contrast(1.01)",
  },
  {
    id: "crimson",
    label: "Crimson Rush",
    hex: "#dc2626",
    // rich red without blowing highlights
    filter: "hue-rotate(-15deg) saturate(1.35) brightness(1.02) contrast(1.05)",
  },
  {
    id: "electric",
    label: "Electric Blue",
    hex: "#3b82f6",
    // slightly deeper blue while keeping details
    filter: "hue-rotate(205deg) saturate(1.4) brightness(0.9) contrast(1.06)",
  },
];

const materialOptions = ["Mesh", "Leather", "Suede", "Knit"];
const materialOverlays = {
  Mesh: {
    style: {
      backgroundImage:
        "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
      backgroundSize: "8px 8px",
      opacity: 0.18,
    },
  },
  Leather: {
    style: {
      backgroundImage:
        "radial-gradient(circle at 0 0, rgba(255,255,255,0.4), transparent 55%)",
      backgroundSize: "180% 180%",
      opacity: 0.16,
    },
  },
  Suede: {
    style: {
      backgroundImage:
        "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 0)",
      backgroundSize: "5px 5px",
      opacity: 0.18,
    },
  },
  Knit: {
    style: {
      backgroundImage:
        "linear-gradient(135deg, rgba(255,255,255,0.25) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.25) 75%, transparent 75%, transparent)",
      backgroundSize: "10px 10px",
      opacity: 0.2,
    },
  },
};
const sizeOptions = [4,5,6, 7, 8, 9, 10, 11];

const Customize = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("product");
  const productFromQuery = products.find((p) => p.id === productId);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(materialOptions[0]);
  const [selectedSize, setSelectedSize] = useState(9);
  const [quantity, setQuantity] = useState(1);

  const previewImage = productFromQuery ? productFromQuery.image : shoe;
  const previewName = productFromQuery
    ? productFromQuery.name
    : "SoleCraft Flex Runner";
  const currentMaterialOverlay =
    materialOverlays[selectedMaterial] || materialOverlays.Mesh;

  const parsePrice = (priceString) => {
    if (!priceString) return 0;
    const numeric = priceString.replace(/[^\d]/g, "");
    return Number(numeric || 0);
  };

  const handleReset = () => {
    setSelectedColor(colorOptions[0]);
    setSelectedMaterial(materialOptions[0]);
    setSelectedSize(9);
    setQuantity(1);
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => {
      const next = prev + delta;
      return next < 1 ? 1 : next;
    });
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert("Please log in to add products to your cart.");
      navigate("/login");
      return;
    }

    const basePrice = productFromQuery
      ? parsePrice(productFromQuery.price)
      : 4999;

    const cartItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      productId: productFromQuery?.id || "custom",
      name: previewName,
      variant: `${selectedColor.label} · ${selectedMaterial}`,
      size: selectedSize,
      quantity,
      price: basePrice,
      image: previewImage,
    };

    addToCart(cartItem);
    alert("Added to cart!");
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-gray-50 min-h-screen">
        <section className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 items-start">
          {/* Preview */}
          <div className="relative bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 rounded-3xl text-white p-8 shadow-xl overflow-hidden">
            <div className="absolute -right-32 -top-32 h-72 w-72 bg-sky-500/20 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-64 w-64 bg-fuchsia-500/10 blur-3xl" />

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300 mb-3">
              Live preview
            </p>

            <h1 className="text-3xl md:text-4xl font-bold">
              {previewName}
            </h1>
            <p className="mt-3 text-sm text-slate-300 max-w-md">
              Tune your sneaker’s color, material and fit before you lock in
              your pair. What you see is what you lace up.
            </p>

            <div className="mt-8 flex justify-center relative">
              {/* Soft glow behind shoe – keep neutral so colour reads on the shoe */}
              <div
                className="absolute inset-0 translate-y-10 scale-110 rounded-full blur-3xl opacity-60"
                style={{ backgroundColor: "#020617" }}
              />

              <div className="relative z-10 w-full max-w-md">
                <img
                  src={previewImage}
                  alt="Customizable shoe preview"
                  className="w-full drop-shadow-2xl transition duration-300"
                  style={{ filter: selectedColor.filter }}
                />

                {/* Subtle material texture overlay, clipped to shoe */}
                <div
                  className="pointer-events-none absolute inset-0 transition duration-300"
                  style={{
                    mixBlendMode: "soft-light",
                    WebkitMaskImage: `url(${previewImage})`,
                    maskImage: `url(${previewImage})`,
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    ...currentMaterialOverlay.style,
                  }}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                Color:{" "}
                <span className="font-semibold">{selectedColor.label}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                Material:{" "}
                <span className="font-semibold">{selectedMaterial}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                Size: <span className="font-semibold">{selectedSize}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">
                Qty: <span className="font-semibold">{quantity}</span>
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-8 text-left">
            {/* Colors */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                Choose color
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Pick a base color for the upper and overlays.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                {colorOptions.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`relative h-10 w-10 rounded-full border-2 transition-transform ${
                      selectedColor.id === color.id
                        ? "border-black scale-110"
                        : "border-gray-300 hover:border-gray-500"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selectedColor.id === color.id && (
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold">
                        ●
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Material */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                Material
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Switch up the feel of your sneaker’s upper.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {materialOptions.map((mat) => (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                      selectedMaterial === mat
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black"
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Size & Quantity */}
            <div className="grid gap-6 md:grid-cols-[2fr,1fr]">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                  Size (UK)
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sizeOptions.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-full text-xs font-semibold border transition ${
                        selectedSize === size
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-700 border-gray-300 hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                  Quantity
                </h2>
                <div className="mt-3 inline-flex items-center rounded-full border border-gray-300 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    className="px-4 py-2 text-sm font-semibold hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 text-sm font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    className="px-4 py-2 text-sm font-semibold hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 transition"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-3 rounded-full border border-gray-300 text-sm font-semibold hover:border-black transition"
              >
                Reset
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Customize;
