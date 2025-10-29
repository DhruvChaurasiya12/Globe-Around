import HomeGeneralArticles from "../components/HomeArticles/HomeGeneralArticles";
import HomeHealthArticles from "../components/HomeArticles/HomeHealthArticles";
import HomeTopStories from "../components/HomeArticles/HomeTopStories";
import HomeBusinessArticles from "../components/HomeArticles/HomeBusinessArticles";
import HomeWorldArticles from "../components/HomeArticles/HomeWorldArticles";
import HomeScienceArticles from "../components/HomeArticles/HomeScienceArticles";
import LoadingSpinner from "../components/LoadingSpinner";
import { useFetchArticles } from "../hooks/useFetchArticles";

const Home = () => {
  // const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  // const { articles, loading } = useFetchArticles(API_KEY);

  const articles = [
    {
      id: 1,
      title: "NASA Discovers Water on the Moon's Surface",
      description:
        "NASA scientists have confirmed the presence of water molecules on the sunlit surface of the Moon, opening new possibilities for lunar exploration.",
      url: "https://www.ok.co.uk/lifestyle/beauty/tiktok-advent-calendar",
      image:
        "https://i2-prod.ok.co.uk/article36144018.ece/ALTERNATES/s1200b/1_IMG_7928.jpg",
      author: "John Smith",
      date: "2025-10-28",
    },
    {
      id: 2,
      title: "Apple Unveils New MacBook Pro with M5 Chip",
      description:
        "Apple has launched its latest MacBook Pro lineup featuring the M5 processor, promising up to 40% faster performance and 30% better battery life.",
      url: "https://www.ok.co.uk/lifestyle/beauty/tiktok-advent-calendar",
      image:
        "https://i2-prod.ok.co.uk/article36144018.ece/ALTERNATES/s1200b/1_IMG_7928.jpg",
      author: "Sarah Johnson",
      date: "2025-10-27",
    },
    {
      id: 3,
      title: "TikTok’s Top Beauty Advent Calendar Goes Viral",
      description:
        "P.Louise's beauty advent calendar has gone viral on TikTok, offering over £700 worth of products and bringing nostalgic holiday vibes.",
      url: "https://www.ok.co.uk/lifestyle/beauty/tiktok-advent-calendar",
      image:
        "https://i2-prod.ok.co.uk/article36144018.ece/ALTERNATES/s1200b/1_IMG_7928.jpg",
      author: "Emily Carter",
      date: "2025-10-25",
    },
    {
      id: 3,
      title: "TikTok’s Top Beauty Advent Calendar Goes Viral",
      description:
        "P.Louise's beauty advent calendar has gone viral on TikTok, offering over £700 worth of products and bringing nostalgic holiday vibes.",
      url: "https://www.ok.co.uk/lifestyle/beauty/tiktok-advent-calendar",
      image:
        "https://i2-prod.ok.co.uk/article36144018.ece/ALTERNATES/s1200b/1_IMG_7928.jpg",
      author: "Emily Carter",
      date: "2025-10-25",
    },
    {
      id: 3,
      title: "TikTok’s Top Beauty Advent Calendar Goes Viral",
      description:
        "P.Louise's beauty advent calendar has gone viral on TikTok, offering over £700 worth of products and bringing nostalgic holiday vibes.",
      url: "https://www.ok.co.uk/lifestyle/beauty/tiktok-advent-calendar",
      image:
        "https://i2-prod.ok.co.uk/article36144018.ece/ALTERNATES/s1200b/1_IMG_7928.jpg",
      author: "Emily Carter",
      date: "2025-10-25",
    },
  ];
  // if (loading) return <LoadingSpinner />;

  return (
    <main className="min-h-screen py-10 bg-transparent justify-center">
      <HomeGeneralArticles articles={articles} />
      <div className="my-15" />
      <HomeHealthArticles articles={articles} />
      <div className="my-15" />
      <HomeTopStories articles={articles} />
      <div className="my-15" />
      <HomeBusinessArticles articles={articles} />
      <div className="my-15" />
      <HomeWorldArticles articles={articles} />
      <div className="my-15" />
      <HomeScienceArticles articles={articles} />
    </main>
  );

  // return (
  //   <main className="min-h-screen py-10 bg-transparent justify-center">
  //     <HomeGeneralArticles articles={articles.general} />
  //     <div className="my-15" />
  //     <HomeHealthArticles articles={articles.health} />
  //     <div className="my-15" />
  //     <HomeTopStories articles={articles.trending} />
  //     <div className="my-15" />
  //     <HomeBusinessArticles articles={articles.business} />
  //     <div className="my-15" />
  //     <HomeWorldArticles articles={articles.world} />
  //     <div className="my-15" />
  //     <HomeScienceArticles articles={articles.science} />
  //   </main>
  // );
};

export default Home;
