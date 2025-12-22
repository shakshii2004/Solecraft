import { useNavigate } from "react-router-dom";
import shoe from "../assets/shoe.png";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen pt-20 px-4 sm:px-6 lg:px-10 flex items-center bg-white">
      <div className="max-w-7xl mx-auto w-full">
        {/* Top Line */}
        <div className="mb-16 lg:mb-20">
          <div className="h-px bg-black w-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 md:space-y-12">
            {/* Minimal Label */}
            <div className="flex items-center gap-4">
              <div className="h-px bg-black w-8"></div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-black">
                Craft Your Own
              </p>
            </div>

            {/* Main Headline - Minimal & Bold */}
            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none text-black tracking-tighter">
                Design
              </h1>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light leading-none text-black tracking-wider">
                Shoes Your Way
              </h1>
            </div>

            {/* Description - Minimal */}
            <p className="text-sm sm:text-base text-black opacity-70 max-w-sm leading-relaxed font-light">
              Create bespoke footwear that reflects your individual aesthetic. Color, material, fit—completely yours.
            </p>

            {/* CTA Buttons - Minimal Design */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button
                onClick={() => navigate("/customize")}
                className="px-8 py-4 bg-black text-white font-semibold text-sm uppercase tracking-wider hover:opacity-80 transition-opacity duration-300 cursor-pointer"
              >
                Customize
              </button>

              <button
                onClick={() => navigate("/collection")}
                className="px-8 py-4 border-2 border-black text-black font-semibold text-sm uppercase tracking-wider hover:bg-black hover:text-white transition-all duration-300 cursor-pointer"
              >
                Explore
              </button>
            </div>

            {/* Stats - Minimal Grid */}
            <div className="pt-12 grid grid-cols-3 gap-8 border-t-2 border-black">
              <div className="space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-black">500+</p>
                <p className="text-xs uppercase tracking-widest font-light text-black opacity-60">Options</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-black">10k</p>
                <p className="text-xs uppercase tracking-widest font-light text-black opacity-60">Users</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl sm:text-4xl font-black text-black">24h</p>
                <p className="text-xs uppercase tracking-widest font-light text-black opacity-60">Delivery</p>
              </div>
            </div>
          </div>

          {/* Right Side - Image with Minimal Styling */}
          <div className="relative flex items-center justify-center min-h-[500px]">
            {/* Minimal geometric shape background */}
            <div className="absolute top-0 right-0 w-32 h-32 border-2 border-black opacity-20"></div>
            <div className="absolute bottom-12 left-0 w-24 h-24 border-2 border-black opacity-10"></div>

            {/* Image */}
            <div
              className="relative cursor-pointer group z-10"
              onClick={() => navigate("/customize")}
            >
              <img
                src={shoe}
                alt="Design your shoe"
                className="w-full max-w-sm lg:max-w-lg drop-shadow-none group-hover:opacity-80 transition-opacity duration-300"
              />
            </div>

            {/* Minimal corner accent */}
            <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-black opacity-40"></div>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-20 h-px bg-black opacity-20"></div>
      </div>
    </section>
  );
};

export default Hero;
