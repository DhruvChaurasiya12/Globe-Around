import HomeGeneralArticles from "../components/HomeArticles/HomeGeneralArticles";
import HomeHealthArticles from "../components/HomeArticles/HomeHealthArticles";
import HomeTopStories from "../components/HomeArticles/HomeTopStories";
import HomeBusinessArticles from "../components/HomeArticles/HomeBusinessArticles";
import HomeWorldArticles from "../components/HomeArticles/HomeWorldArticles";
import HomeScienceArticles from "../components/HomeArticles/HomeScienceArticles";
import LoadingSpinner from "../components/LoadingSpinner";
import { useFetchArticles } from "../hooks/useFetchArticles";

const Home = () => {
  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  const { articles, loading } = useFetchArticles(API_KEY);

  if (loading) return <LoadingSpinner />;

  return (
    <main className="min-h-screen py-10 bg-transparent justify-center">
      <HomeGeneralArticles articles={articles.general} />
      <div className="my-15" />
      <HomeHealthArticles articles={articles.health} />
      <div className="my-15" />
      <HomeTopStories articles={articles.trending} />
      <div className="my-15" />
      <HomeBusinessArticles articles={articles.business} />
      <div className="my-15" />
      <HomeWorldArticles articles={articles.world} />
      <div className="my-15" />
      <HomeScienceArticles articles={articles.science} />
    </main>
  );
};

export default Home;
