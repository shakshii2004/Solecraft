import { useState } from "react";
import beforeImg from "../assets/before.png";
import afterImg from "../assets/after.png";

const ShoeCompare = () => {
  const [position, setPosition] = useState(50);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, percent)));
  };

  return (
    <section className="py-16">
      <div
        onMouseMove={handleMove}
        className="relative mx-auto w-full max-w-[900px] h-[500px] overflow-hidden rounded-2xl bg-white cursor-ew-resize"
      >
        {/* AFTER IMAGE */}
        <img
          src={afterImg}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* BEFORE IMAGE (CLIPPED) */}
        <div
          className="absolute top-0 left-0 h-full overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <img
            src={beforeImg}
            alt="Before"
            className="w-full h-full object-cover"
          />
        </div>

        {/* DIVIDER */}
        <div
          className="absolute top-0 h-full w-0.5 bg-white z-10"
          style={{ left: `${position}%` }}
        />

        {/* HANDLE */}
        <div
          className="absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white font-bold shadow-lg select-none"
          style={{ left: `calc(${position}% - 20px)` }}
        >
          ||
        </div>

        {/* LABELS */}
        <span className="absolute top-4 left-4 rounded-md bg-white px-3 py-1 text-sm font-semibold">
          Before
        </span>
        <span className="absolute top-4 right-4 rounded-md bg-white px-3 py-1 text-sm font-semibold">
          After
        </span>
      </div>
    </section>
  );
};

export default ShoeCompare;
