import GradientEffect from "../GradientEffect";
import SectionHeader from "../SectionHeader";

const HomeBusinessArticles = ({ articles }) => {
  if (!articles || articles.length < 3) {
    return (
      <>
        <SectionHeader title="Business" />
        <div>No articles available.</div>
      </>
    );
  }

  return (
    <>
      <SectionHeader title="Business" />

      <div className="grid md:grid-cols-2 gap-4 my-12">
        {articles.slice(0, 2).map((article, index) => (
          <div
            key={index}
            className="md: relative overflow-hidden group h-[350px]"
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full"
            >
              <img
                src={article.image || "/no-image.jpg"}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-500 "
              />

              <GradientEffect />

              {/* Text inside image */}
              <div className="absolute bottom-0 p-6">
                <h2 className="text-white text-2xl font-bold leading-snug line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-gray-200 text-sm mt-2 line-clamp-2">
                  {article.description}
                </p>
              </div>
            </a>
          </div>
        ))}
      </div>
    </>
  );
};

export default HomeBusinessArticles;
