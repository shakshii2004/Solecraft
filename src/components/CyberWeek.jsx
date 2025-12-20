import { useNavigate } from "react-router-dom";
import cyber1 from "../assets/cyber1.jpg";
import cyber2 from "../assets/cyber2.png";

const CyberWeek = () => {
  const navigate = useNavigate();

  return (
    <section className="px-5 py-10">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-extrabold mb-5">
        UNLEASH YOUR STYLE
      </h2>

      {/* Image grid */}
      <div className="flex flex-wrap gap-5">
        
        {/* IMAGE 1 — WITH OVERLAY */}
        <div className="flex-1 min-w-[300px] relative rounded-2xl overflow-hidden cursor-pointer">
          <img
            src={cyber1}
            alt="Cyber Week Sale"
            className="w-full h-full object-cover"
          />

          {/* Overlay text */}
          <div className="absolute bottom-5 left-5 text-white flex flex-col gap-2 max-w-[80%]">
            <p className="text-xs tracking-wide">
              LIMITED TIME
            </p>

            <h3 className="text-xl font-bold">
              EXTRA 30% OFF
            </h3>

            <button
              className="mt-1 px-4 py-2 bg-black text-white w-fit text-sm font-medium hover:bg-gray-900 transition"
              onClick={() => navigate("/collection")}
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* IMAGE 2 — NO TEXT */}
        <div className="flex-1 min-w-[300px] rounded-2xl overflow-hidden">
          <img
            src={cyber2}
            alt="Discount Sale"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default CyberWeek;
