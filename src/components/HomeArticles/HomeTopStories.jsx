import GradientEffect from "../GradientEffect";
import SectionHeader from "../SectionHeader";
import HomeAdvertisement from "./HomeAdvertisement";

const HomeTopStories = ({ articles }) => {
  // articles = articles.slice(0, 4);
  if (!articles || articles.length < 3) {
    return (
      <>
        <SectionHeader title="Top Stories" />
        <div>No articles available.</div>
      </>
    );
  }

  return (
    <>
      <SectionHeader title="Top Stories" />

      <div className="grid md:grid-cols-3 gap-4 mt-12 mb-4">
        {/* LEFT BIG CARD (2 COLS) */}
        <div className="md:col-span-2 relative overflow-hidden group h-[500px]">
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

        <HomeAdvertisement />
      </div>

      <div className="flex gap-4 mb-12">
        {articles.slice(1, 3).map((article, index) => (
          <div key={index} className="w-1/2 h-100">
            <div className="relative w-full">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-80 object-cover"
              />

              <GradientEffect />
            </div>
            <div>
              <div className="text-xs font-semibold tracking-wide text-blue-600 uppercase mt-3">
                {article.category}
              </div>
              <h1 className="font-semibold text-2xl leading-snug line-clamp-2 mt-1 ">
                {article.title}
              </h1>
              <p className="text-xs text-black my-1">{article.date}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default HomeTopStories;
