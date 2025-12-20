import { useNavigate } from "react-router-dom";
import reel1 from "../assets/reel1.mp4";
import reel2 from "../assets/reel2.mp4";
import reel3 from "../assets/reel3.mp4";
import reel4 from "../assets/reel4.mp4";
import reel5 from "../assets/reel5.mp4";
import reel6 from "../assets/reel6.mp4";
import reel7 from "../assets/reel7.mp4";

const videos = [
  { id: 1, video: reel1, name: "Teal Street Sneakers", price: "₹3599" },
  { id: 2, video: reel2, name: "Chunky Night Sneakers", price: "₹7499" },
  { id: 3, video: reel3, name: "Black Performance Shoes", price: "₹6999" },
  { id: 4, video: reel4, name: "Teal Foam Runners", price: "₹6999" },
  { id: 5, video: reel5, name: "Urban High Sneakers", price: "₹5599" },
  { id: 6, video: reel6, name: "White Daily Sneakers", price: "₹4299" },
  { id: 7, video: reel7, name: "Street Flex High-Top", price: "₹6199" },
];

const WatchWantWear = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-20">
      <h2 className="text-center text-2xl font-bold mb-8">
        WATCH · WANT · WEAR
      </h2>

      <div className="flex gap-5 overflow-x-auto px-5 pb-5">
        {videos.map((item) => (
          <button
            key={item.id}
            type="button"
            className="min-w-[220px] border border-gray-300 rounded-xl text-left bg-white hover:border-black transition cursor-pointer"
            onClick={() => navigate("/collection")}
          >
            <div className="overflow-hidden rounded-xl">
              <video
                src={item.video}
                autoPlay
                loop
                muted
                className="w-full h-[260px] object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>

            <div className="p-3">
              <p className="text-sm">{item.name}</p>
              <p className="font-bold">{item.price}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default WatchWantWear;
