import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { products } from "../data/products";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";

const categoryLabels = {
  lifestyle: "Lifestyle",
  running: "Running",
  limited: "Limited Drop",
};

const parsePrice = (priceString) => {
  if (!priceString) return 0;
  const numeric = priceString.replace(/[^\d]/g, "");
  return Number(numeric || 0);
};

const parseDiscount = (discountString) => {
  if (!discountString) return 0;
  const numeric = discountString.replace(/[^\d]/g, "");
  return Number(numeric || 0);
};

const Collection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const filteredAndSorted = useMemo(() => {
    const filtered = products.filter((p) => {
      const matchesCategory =
        activeCategory === "all" || p.category === activeCategory;

      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    const items = [...filtered];

    if (sortBy === "price-low") {
      items.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "price-high") {
      items.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else if (sortBy === "discount") {
      items.sort(
        (a, b) => parseDiscount(b.discount) - parseDiscount(a.discount)
      );
    }

    return items;
  }, [activeCategory, sortBy, searchQuery]);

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
                <option value="discount">Best Discount</option>
              </select>
            </div>
          </div>
        </header>

        {/* Count */}
        <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
          <p>
            Showing <span className="font-semibold text-gray-800">{count}</span>{" "}
            styles
            {activeCategory !== "all" && (
              <span>
                {" "}
                in{" "}
                <span className="font-semibold text-gray-800">
                  {categoryLabels[activeCategory]}
                </span>
              </span>
            )}
          </p>
        </div>

        {/* Products */}
        <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredAndSorted.map((shoe) => (
            <article
              key={shoe.id}
              className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition overflow-hidden flex flex-col cursor-pointer"
              onClick={() => navigate(`/product/${shoe.id}`)}
            >
              {/* Wishlist */}
              <button
                className="absolute top-3 right-3 z-20 text-lg"
                onClick={(e) => {
                  e.stopPropagation();
                  isInWishlist(shoe.id)
                    ? removeFromWishlist(shoe.id)
                    : addToWishlist(shoe);
                }}
              >
                {isInWishlist(shoe.id) ? (
                  <FaHeart className="text-red-500" />
                ) : (
                  <FaRegHeart className="text-gray-400 hover:text-red-500 transition" />
                )}
              </button>

              {shoe.discount && (
                <span className="absolute top-3 left-3 z-10 rounded-full bg-red-600 text-white text-xs font-semibold px-2 py-1">
                  {shoe.discount}
                </span>
              )}

              {shoe.category && (
                <span className="absolute top-3 right-10 z-10 rounded-full bg-white/90 text-[10px] font-semibold px-2 py-1 text-gray-700 border border-gray-200">
                  {categoryLabels[shoe.category]}
                </span>
              )}

              <div className="bg-gray-50 px-4 pt-6 pb-4 flex-1 flex items-center justify-center">
                <img
                  src={shoe.image}
                  alt={shoe.name}
                  className="w-full h-40 object-contain group-hover:scale-105 transition"
                />
              </div>

              <div className="px-4 py-4 text-left">
                <h2 className="text-sm font-semibold line-clamp-2">
                  {shoe.name}
                </h2>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-sm font-bold text-red-600">
                    {shoe.price}
                  </span>
                  {shoe.mrp && (
                    <span className="text-xs text-gray-400 line-through">
                      {shoe.mrp}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs text-gray-500 line-clamp-2">
                  {shoe.description}
                </p>

                <div className="mt-4 flex gap-2">
                  <button
                    className="flex-1 px-3 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-gray-900 transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/product/${shoe.id}`);
                    }}
                  >
                    View details
                  </button>
                  <button
                    className="px-3 py-2 rounded-full border border-gray-300 text-xs font-semibold hover:border-black transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/customize?product=${shoe.id}`);
                    }}
                  >
                    Customize
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filteredAndSorted.length === 0 && (
          <p className="text-center text-gray-500 mt-12">
            No products found.
          </p>
        )}
      </main>

      <Footer />
    </>
  );
};

export default Collection;
