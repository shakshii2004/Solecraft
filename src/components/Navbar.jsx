import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { FaHeart } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const { totalCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/collection?search=${encodeURIComponent(searchText)}`);
      setSearchText("");
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 px-10 flex items-center justify-between bg-white shadow-sm z-50">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        SOLECRAFT
      </h1>

      <ul className="hidden md:flex gap-8 text-sm font-medium">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/customize")}>Customize</li>
        <li onClick={() => navigate("/collection")}>Collection</li>
      </ul>

      <form onSubmit={handleSearch} className="hidden md:flex">
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search shoes..."
          className="px-4 py-1.5 rounded-full border border-gray-300 text-sm"
        />
      </form>

      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={() => navigate("/wishlist")}
          className="relative border px-3 py-1 rounded-full"
        >
          <FaHeart className="text-red-500" />
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
              {wishlistCount}
            </span>
          )}
        </button>

        {isAuthenticated ? (
          <>
            <span className="hidden md:inline text-gray-600">
              {user.email.split("@")[0]}
            </span>
            <button
              className="border px-3 py-1 rounded-full text-xs"
              onClick={logout}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            className="border px-3 py-1 rounded-full text-xs"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}

        <button
          className="border px-4 py-1 rounded-full"
          onClick={() => navigate("/cart")}
        >
          Cart ({totalCount})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
