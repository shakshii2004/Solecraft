import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
  if (!email) {
    alert("Please enter your email");
    return;
  }

  console.log("Subscriber email:", email);
  alert("Thank you for subscribing! You'll receive updates soon.");
  setEmail("");
};


  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #020617, #0f172a)",
      }}
      className="relative overflow-hidden text-gray-200 px-5 pt-20 pb-10 rounded-t-[40px]"
    >
      <div className="absolute -top-32 -right-32 h-[300px] w-[300px] rounded-full bg-sky-400/30 blur-3xl" />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2
            className="text-2xl font-extrabold cursor-pointer"
            onClick={() => navigate("/")}
          >
            SoleCraft
          </h2>
          <p className="mt-4 text-gray-400 leading-relaxed">
            Crafted sneakers for street, speed, and style.
            Designed to move with you.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-sm font-black mb-4 uppercase tracking-wide">
            Explore
          </h4>
          <ul className="space-y-2 text-gray-300">
            <li onClick={() => navigate("/collection")} className="cursor-pointer hover:text-white">
              New Drops
            </li>
            <li onClick={() => navigate("/collection")} className="cursor-pointer hover:text-white">
              Trending
            </li>
            <li onClick={() => navigate("/customize")} className="cursor-pointer hover:text-white">
              Custom Shoes
            </li>
            <li onClick={() => navigate("/collection")} className="cursor-pointer hover:text-white">
              Limited Editions
            </li>
          </ul>
        </div>

        {/* Support */}
<div>
  <h4 className="text-sm font-black mb-4 uppercase tracking-wide">
    Support
  </h4>
  <ul className="space-y-2 text-gray-300">
    <li
      onClick={() => navigate("/faq")}
      className="cursor-pointer hover:text-white transition"
    >
      FAQs
    </li>
    <li
      onClick={() => navigate("/returns")}
      className="cursor-pointer hover:text-white transition"
    >
      Returns & Exchange
    </li>
    <li
      onClick={() => navigate("/track-order")}
      className="cursor-pointer hover:text-white transition"
    >
      Order Tracking
    </li>
    <li
      onClick={() => navigate("/privacy-policy")}
      className="cursor-pointer hover:text-white transition"
    >
      Privacy Policy
    </li>
  </ul>
</div>


        {/* Newsletter */}
        <div>
          <h4 className="text-sm font-black mb-4 uppercase tracking-wide">
            Stay in Loop
          </h4>

          <div className="flex overflow-hidden rounded-xl bg-white/10 mt-3">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-gray-400"
            />
            <button
              onClick={handleSubscribe}
              className="bg-sky-400 px-5 text-slate-950 hover:bg-sky-300 transition"
            >
              <FaArrowRight />
            </button>
          </div>

          <div className="flex gap-4 mt-6">
            <SocialIcon
              Icon={FaInstagram}
              link="https://instagram.com"
            />
            <SocialIcon
              Icon={FaTwitter}
              link="https://twitter.com"
            />
            <SocialIcon
              Icon={FaLinkedin}
              link="https://linkedin.com"
            />
            <SocialIcon
              Icon={FaGithub}
              link="https://github.com"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} SoleCraft. Designed & built with ❤️
      </div>
    </footer>
  );
};

const SocialIcon = ({ Icon, link }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="w-[42px] h-[42px] rounded-xl bg-white/10 grid place-items-center cursor-pointer hover:bg-white/20 transition"
  >
    <Icon />
  </a>
);

export default Footer;
