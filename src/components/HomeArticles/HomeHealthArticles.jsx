import GradientEffect from "../GradientEffect";
import SectionHeader from "../SectionHeader";

const HomeHealthArticles = ({ articles }) => {
  if (!articles || articles.length < 4) {
    return (
      <>
        <SectionHeader title="Health" />
        <div>No articles available.</div>
      </>
    );
  }

  return (
    <>
      <SectionHeader title="Health" />

      <div className="flex gap-4 my-12">
        {articles.slice(0, 4).map((article, index) => (
          <div key={index} className="w-1/4">
            <div className="relative w-full">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />

              <GradientEffect />
            </div>

            <div>
              <div className="text-xs font-semibold tracking-wide text-blue-600 uppercase mt-6">
                {article.category}
              </div>
              <h3 className="font-semibold text-base leading-snug line-clamp-2 mt-3">
                {article.title}
              </h3>
              <p className="text-xs text-gray-500 mt-3">{article.date}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default HomeHealthArticles;
