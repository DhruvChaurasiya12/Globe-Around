import GradientEffect from "../GradientEffect";

const HomeGeneralArticles = ({ articles }) => {
  if (!articles || articles.length < 3) {
    return (
      <>
        <div>No articles available.</div>
      </>
    );
  }

  return (
    <div className="w-full  mx-auto">
      <div className="grid md:grid-cols-4 gap-4 w-full">
        {/* LEFT BIG CARD (2 COLS) */}
        <div className="md:col-span-2 relative overflow-hidden group h-[500px] ">
          <a
            href={articles[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full h-full"
          >
            <img
              src={articles[0].image || "/no-image.jpg"}
              alt={articles[0].title}
              className="w-full h-full object-cover transition-transform duration-500 "
            />

            <GradientEffect />

            {/* Text inside image */}
            <div className="absolute bottom-0 p-6">
              <h2 className="text-white text-2xl font-bold leading-snug line-clamp-2">
                {articles[0].title}
              </h2>
              <p className="text-gray-200 text-sm mt-2 line-clamp-2">
                {articles[0].description}
              </p>
            </div>
          </a>
        </div>

        {/* RIGHT COLUMN (2 COLS) */}
        <div className="md:col-span-2 flex flex-col gap-4">
          {/* TOP SMALL CARD */}
          <a
            href={articles[1].url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid grid-cols-2 h-[242px] overflow-hidden group"
          >
            {/* Image (left half) */}
            <div className="relative h-full">
              <img
                src={articles[1].image || "/no-image.jpg"}
                alt={articles[1].title}
                className="w-full h-full object-cover transition-transform duration-500 "
              />
              <GradientEffect />
            </div>

            {/* Text (right half) */}
            <div className="p-4 flex flex-col justify-center ">
              <h3 className="text-black text-lg font-semibold line-clamp-2 hover:text-blue-600 transition-colors">
                {articles[1].title}
              </h3>
              <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                {articles[1].description}
              </p>
            </div>
          </a>

          {/* BOTTOM SMALL CARD */}
          <a
            href={articles[2].url}
            target="_blank"
            rel="noopener noreferrer"
            className="grid grid-cols-2 h-[242px] overflow-hidden group"
          >
            {/* Image (left half) */}
            <div className="relative h-full">
              <img
                src={articles[2].image || "/no-image.jpg"}
                alt={articles[2].title}
                className="w-full h-full object-cover transition-transform duration-500 "
              />
              <GradientEffect />
            </div>

            {/* Text (right half) */}
            <div className="p-4 flex flex-col justify-center ">
              <h3 className="text-black text-lg font-semibold line-clamp-2 hover:text-blue-600 transition-colors">
                {articles[2].title}
              </h3>
              <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                {articles[2].description}
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomeGeneralArticles;
