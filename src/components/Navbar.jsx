import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { FaHeart, FaRegHeart, FaShoppingCart, FaBars, FaTimes, FaSearch, FaUser, FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  const [searchText, setSearchText] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/collection?search=${encodeURIComponent(searchText)}`);
      setSearchText("");
      setMobileMenuOpen(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Collection", path: "/collection" },
    { label: "Customize", path: "/customize" },
    { label: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => {
              navigate("/");
              setMobileMenuOpen(false);
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SC</span>
              </div>
              <h1 className="text-lg font-bold text-gray-900 hidden sm:inline">
                SoleCraft
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`text-sm font-medium transition-colors relative group cursor-pointer ${
                  isActive(link.path)
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full ${
                    isActive(link.path) ? "w-full" : ""
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex items-center"
          >
            <div className="relative">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search shoes..."
                className="w-56 lg:w-64 px-4 py-2 pl-10 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Wishlist - Desktop */}
            <button
              onClick={() => navigate("/wishlist")}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:border-gray-900 hover:bg-gray-50 transition-all duration-300 relative group cursor-pointer"
              title="Wishlist"
            >
              {wishlistCount > 0 ? (
                <FaHeart className="text-red-500 text-lg" />
              ) : (
                <FaRegHeart className="text-gray-600 text-lg" />
              )}
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Wishlist
              </span>
            </button>

            {/* User Menu - Desktop */}
            {isAuthenticated && (
              <div className="hidden md:block relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-all duration-300 text-sm font-medium cursor-pointer"
                >
                  <FaUser className="text-gray-600" />
                  <span className="text-gray-900">
                    {user?.name || user?.email?.split("@")[0]}
                  </span>
                  <FaChevronDown
                    className={`text-gray-600 text-xs transition transform ${
                      userMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-10">
                    {user?.isAdmin && (
                      <>
                        <button
                          onClick={() => {
                            navigate("/admin");
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                        >
                          Admin Dashboard
                        </button>
                        <hr className="my-1" />
                      </>
                    )}
                    <button
                      onClick={() => {
                        navigate("/orders");
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition cursor-pointer"
                    >
                      My Orders
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {!isAuthenticated && (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="hidden md:block px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-full transition cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="hidden md:block px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-full transition cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}

            {/* Cart Button */}
            <button
              onClick={() => navigate("/cart")}
              className="relative flex items-center justify-center w-10 h-10 sm:w-auto sm:px-4 rounded-full border border-gray-300 hover:border-gray-900 hover:bg-gray-50 transition-all duration-300 font-medium text-sm cursor-pointer"
              title="Shopping Cart"
            >
              <FaShoppingCart className="text-gray-600 text-lg sm:text-base" />
              {totalCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
              <span className="hidden sm:inline ml-2 text-gray-700">
                {totalCount > 0 ? `(${totalCount})` : "(0)"}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-all duration-300 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <FaTimes className="text-gray-900" />
              ) : (
                <FaBars className="text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 space-y-3">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="px-4">
              <div className="relative">
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search shoes..."
                  className="w-full px-4 py-2 pl-10 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              </div>
            </form>

            {/* Mobile Navigation */}
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    navigate(link.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm font-medium rounded-lg transition ${
                    isActive(link.path)
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Mobile Auth */}
            <div className="px-4 space-y-2 border-t border-gray-200 pt-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 px-2 py-2">
                    <FaUser className="text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">
                      {user?.name || user?.email?.split("@")[0]}
                    </span>
                  </div>
                  {user?.isAdmin && (
                    <button
                      onClick={() => {
                        navigate("/admin");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition"
                    >
                      Admin Dashboard
                    </button>
                  )}
                  <button
                    onClick={() => {
                      navigate("/orders");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition"
                  >
                    My Orders
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      navigate("/login");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 rounded-lg transition"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      navigate("/register");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile Wishlist */}
            <button
              onClick={() => {
                navigate("/wishlist");
                setMobileMenuOpen(false);
              }}
              className="w-full mx-4 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition flex items-center gap-2 text-sm font-medium"
            >
              {wishlistCount > 0 ? (
                <FaHeart className="text-red-500" />
              ) : (
                <FaRegHeart className="text-gray-600" />
              )}
              Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
