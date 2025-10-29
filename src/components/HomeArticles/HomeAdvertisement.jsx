import GradientEffect from "../GradientEffect";

const HomeAdvertisement = () => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background Image */}
      <img
        src="https://imgs.search.brave.com/W1-e58Ij32Uze4Xn0_hrRfj5eCt9_qNpT1onMEWRbbM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by9vbmxpbmUt/aW50ZXJuZXQtYmFu/bmVyLXRleHQteW91/ci0yNjBudy0xMjgz/MzUxMjQuanBn"
        alt="Ad Banner"
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      />

      {/* Gradient Overlay */}
      <GradientEffect />

      {/* Ad Text */}
      <div className="absolute inset-0 flex flex-col justify-end px-6 py-12 text-white">
        <span className="text-sm text-yellow-400 font-semibold uppercase">
          Advertisement
        </span>
        <h2 className="text-lg font-bold leading-tight">
          Stay Updated. Read Smarter.
        </h2>
      </div>
    </div>
  );
};

export default HomeAdvertisement;
