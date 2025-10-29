import { useEffect, useState } from "react";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const useFetchArticles = (API_KEY) => {
  const [articles, setArticles] = useState({
    general: [],
    health: [],
    science: [],
    trending: [],
    world: [],
    business: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchCategory = async (category) => {
    try {
      const url = `https://api.worldnewsapi.com/search-news?api-key=${API_KEY}&language=en&number=5&text=${encodeURIComponent(
        category
      )}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.news && Array.isArray(data.news)) {
        return data.news.map((article) => ({
          id: article.id || `${category}-${Math.random()}`,
          title: article.title || "Untitled Article",
          description:
            article.summary ||
            article.text?.slice(0, 180) ||
            "No description available.",
          url: article.url,
          image: article.image || "/no-image.jpg",
          source: article.source_country?.toUpperCase() || "Unknown",
          date: article.publish_date?.split(" ")[0] || "N/A",
          author: article.author || "Anonymous",
          category : article.category || category,
          sentiment: article.sentiment || 0,
        }));
      } else {
        console.warn(`⚠️ No valid news for category "${category}"`);
        return [];
      }
    } catch (err) {
      console.error(`❌ Error fetching ${category}:`, err);
      return [];
    }
  };

  useEffect(() => {
    const fetchAll = async () => {
      const categories = [
        "general",
        "health",
        "science",
        "trending",
        "business",
        "world",
      ];

      for (let i = 0; i < categories.length; i++) {
        const category = categories[i];
        const data = await fetchCategory(category);
        setArticles((prev) => ({ ...prev, [category]: data }));
        console.log(`✅ Loaded ${category} (${data.length} articles)`);

        if (i < categories.length - 1) await delay(1000);
      }

      setLoading(false);
    };

    fetchAll();
  }, []);

  return { articles, loading };
};
