import "./index.css";

const Ratings = () => {
  return (
    <div className="bg-[#f7f8ff]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 py-20 px-4">
        <div className="w-64 h-36 bg-[#e6eeff] rounded-xl flex flex-col items-center justify-center">
          <h1 className="text-[#4648d4] font-extrabold text-6xl">10k+</h1>
          <p className="text-lg text-[#3a3a3a] mt-2">Active Devs</p>
        </div>

        <div className="w-64 h-36 bg-[#e6eeff] rounded-xl flex flex-col items-center justify-center">
          <h1 className="text-[#006691] font-extrabold text-6xl">500+</h1>
          <p className="text-lg text-[#3a3a3a] mt-2">Projects</p>
        </div>

        <div className="w-64 h-36 bg-[#e6eeff] rounded-xl flex flex-col items-center justify-center">
          <h1 className="text-[#0b1d30] font-extrabold text-6xl">99.9%</h1>
          <p className="text-lg text-[#3a3a3a] mt-2">Uptime</p>
        </div>

        <div className="w-64 h-36 bg-[#e6eeff] rounded-xl flex flex-col items-center justify-center">
          <h1 className="text-[#8f4700] font-extrabold text-6xl">24/7</h1>
          <p className="text-lg text-[#3a3a3a] mt-2">Expert Support</p>
        </div>
      </div>
    </div>
  );
};

export default Ratings;
