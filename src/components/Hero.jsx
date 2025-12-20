import { useNavigate } from "react-router-dom";
import shoe from "../assets/shoe.png";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen pt-20 px-10 flex items-center bg-gray-100">
      
      {/* Left Content */}
      <div className="w-full md:w-1/2 space-y-6">
        <h1 className="text-5xl font-bold leading-tight">
          Design Shoes <br /> Your Way
        </h1>

        <p className="text-gray-600 max-w-md">
          Customize color, material and fit to create
          shoes that match your style.
        </p>

        <div className="flex gap-4">
          <button
            className="bg-black text-white px-6 py-3 rounded-full"
            onClick={() => navigate("/customize")}
          >
            Start Customizing
          </button>

          <button
            className="border px-6 py-3 rounded-full"
            onClick={() => navigate("/collection")}
          >
            View Collection
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div
  className="hidden md:flex w-1/2 justify-center cursor-pointer"
  onClick={() => navigate("/customize")}
>
  <img
    src={shoe}
    alt="Shoe Preview"
    className="w-[5000px] drop-shadow-xl hover:scale-105 transition"
  />
</div>

    </section>
  );
};

export default Hero;
