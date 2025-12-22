const Subscribe = () => {
  return (
    <div className="py-20 px-5 text-center">
      <h2 className="text-2xl md:text-3xl font-bold">
        Stay in the Loop! 
      </h2>

      <p className="mt-3 text-base text-gray-600">
        Subscribe to stay updated on new launches,
        promotions and amazing deals
      </p>

      <div className="mt-8 flex justify-center gap-3 flex-wrap">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-3 w-[260px] border border-gray-300 outline-none"
        />

        <button className="px-6 py-3 bg-[#0b1c39] text-white font-semibold hover:bg-[#09162d] transition">
          SUBSCRIBE
        </button>
      </div>
    </div>
  );
};

export default Subscribe;
