import GradientEffect from "../GradientEffect";
import SectionHeader from "../SectionHeader";

const HomeScienceArticles = ({ articles }) => {

  if (!articles || articles.length < 3) {
    return (
      <>
        <SectionHeader title="Science" />
        <div>No articles available.</div>
      </>
    );
  }

  return (
    <>
      <SectionHeader title="Science" />

      <div className="grid md:grid-cols-2 gap-4 my-12">
        {articles.slice(0, 2).map((article, index) => (
          <div key={index} className="w-full">
            <div className="relative w-full h-[300px]">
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
              <h3 className="font-semibold text-2xl leading-snug line-clamp-2 mt-3">
                {article.title}
              </h3>
              <p className=" text-gray-900 mt-3">{article.description}</p>
              <p className="text-xs text-gray-500 mt-3">{article.date}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default HomeScienceArticles;
