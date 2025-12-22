import { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import api from "../api/axios";

const categoryLabels = {
  lifestyle: "Lifestyle",
  running: "Running",
  limited: "Limited Drop",
};

const Collection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/product/products");
      setProducts(data.Products || data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSorted = useMemo(() => {
    const filtered = products.filter((p) => {
      const matchesCategory =
        activeCategory === "all" ||
        (p.category && p.category.toLowerCase() === activeCategory.toLowerCase());

      const matchesSearch =
        (p.title || p.name).toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description || "").toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    const items = [...filtered];

    if (sortBy === "price-low") {
      items.sort((a, b) => {
        const priceA = a.variants?.[0]?.price || a.price || 0;
        const priceB = b.variants?.[0]?.price || b.price || 0;
        return priceA - priceB;
      });
    } else if (sortBy === "price-high") {
      items.sort((a, b) => {
        const priceA = a.variants?.[0]?.price || a.price || 0;
        const priceB = b.variants?.[0]?.price || b.price || 0;
        return priceB - priceA;
      });
    }

    return items;
  }, [products, activeCategory, sortBy, searchQuery]);

  const count = filteredAndSorted.length;

  const renderFilterChip = (id, label) => {
    const isActive = activeCategory === id;
    return (
      <button
        key={id}
        className={`px-4 py-2 rounded-full border text-sm transition ${
          isActive
            ? "bg-black text-white border-black"
            : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
        }`}
        onClick={() => setActiveCategory(id)}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-gray-50 min-h-screen">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 text-left">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-500">
              Browse the drop
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              SoleCraft Collection
            </h1>
            <p className="text-gray-600 mt-3 max-w-xl">
              Discover our best-sellers, performance runners, and daily-wear
              staples. Tap a pair to see details or start customizing.
            </p>

            {searchQuery && (
              <p className="text-sm text-gray-500 mt-2">
                Showing results for{" "}
                <span className="font-semibold">“{searchQuery}”</span>
              </p>
            )}
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 text-sm">
            <div className="flex flex-wrap gap-2">
              {renderFilterChip("all", "All")}
              {renderFilterChip("lifestyle", "Lifestyle")}
              {renderFilterChip("running", "Running")}
              {renderFilterChip("limited", "Limited")}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Sort by</span>
              <select
                className="text-xs border border-gray-300 rounded-full px-3 py-1 bg-white focus:outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </header>

        {/* Count */}
        <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
          <p>
            Showing{" "}
            <span className="font-semibold text-gray-800">{count}</span>{" "}
            styles
            {activeCategory !== "all" && (
              <span>
                {" "}
                in{" "}
                <span className="font-semibold text-gray-800">
                  {categoryLabels[activeCategory] || activeCategory}
                </span>
              </span>
            )}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : (
          <>
            {/* Products */}
            {count === 0 ? (
              <div className="flex items-center justify-center py-16">
                <p className="text-gray-600">
                  No products found matching your criteria.
                </p>
              </div>
            ) : (
              <section className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                {filteredAndSorted.map((product) => (
                  <article
                    key={product._id || product.id}
                    className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
                    onClick={() => navigate(`/product/${product.slug || product._id || product.id}`)}
                  >
                    {/* Wishlist */}
                    <button
                      className="absolute top-3 right-3 z-20 text-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        isInWishlist(product._id || product.id)
                          ? removeFromWishlist(product._id || product.id)
                          : addToWishlist({
                              id: product._id || product.id,
                              name: product.title || product.name,
                              price: `₹${product.variants?.[0]?.price || product.price || 0}`,
                              image:
                                (product.imageUrl?.[0] || product.media?.[0]) ||
                                product.image,
                              description: product.description || "",
                              category: product.category || "",
                            });
                      }}
                    >
                      {isInWishlist(product._id || product.id) ? (
                        <FaHeart className="text-red-500" />
                      ) : (
                        <FaRegHeart className="text-gray-400 hover:text-red-500 transition" />
                      )}
                    </button>

                    <div className="bg-gray-50 px-4 pt-6 pb-4 flex-1 flex items-center justify-center min-h-[200px]">
                      <img
                        src={
                          (product.imageUrl?.[0] || product.media?.[0]) ||
                          product.image ||
                          "/placeholder-shoe.jpg"
                        }
                        alt={product.title || product.name}
                        className="w-full h-40 object-contain group-hover:scale-105 transition"
                      />
                    </div>

                    <div className="px-4 py-4 text-left">
                      <h2 className="text-sm font-semibold line-clamp-2 mb-2">
                        {product.title || product.name}
                      </h2>

                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-gray-900">
                          ₹
                          {(
                            product.variants?.[0]?.price ||
                            product.price ||
                            0
                          ).toFixed(0)}
                        </span>
                      </div>

                      <p className="mt-3 text-xs text-gray-500 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="mt-4 flex gap-2">
                        <button
                          className="flex-1 px-3 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-gray-900 transition"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/product/${product.slug || product._id || product.id}`);
                          }}
                        >
                          View details
                        </button>
                        <button
                          className="px-3 py-2 rounded-full border border-gray-300 text-xs font-semibold hover:border-black transition"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/customize?product=${product._id || product.id}`);
                          }}
                        >
                          Customize
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </>
        )}
      </main>

      <Footer />
    </>
  );
};

export default Collection;
