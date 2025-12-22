import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      return;
    }
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="col-span-1">
            <h2
              className="text-lg font-bold text-white cursor-pointer hover:text-gray-300 transition"
              onClick={() => navigate("/")}
            >
              SoleCraft
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Crafted sneakers for street, speed, and style. Designed to move with you.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 lg:mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => navigate("/collection")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  New Drops
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/collection")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Trending
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/customize")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Custom Shoes
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/collection")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Limited Editions
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 lg:mb-5">
              Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => navigate("/faq")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/returns")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Returns & Exchange
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/track-order")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Order Tracking
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate("/privacy-policy")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 lg:mb-5">
              Stay in Loop
            </h3>
            <form onSubmit={handleSubscribe} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 sm:px-4 py-2.5 bg-gray-900 border border-gray-800 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gray-700 transition"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-cyan-500 text-white text-sm font-medium hover:bg-cyan-600 transition whitespace-nowrap"
                >
                  Send
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-gray-400">Thank you for subscribing</p>
              )}
            </form>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition"
                title="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition"
                title="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition"
                title="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition"
                title="GitHub"
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <p className="text-center text-xs lg:text-sm text-gray-500">
            © {new Date().getFullYear()} SoleCraft. Designed & built with care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
