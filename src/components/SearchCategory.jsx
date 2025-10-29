import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import LoadingSpinner from "./LoadingSpinner";

const SearchCategory = () => {
  const { query } = useParams(); // e.g. "technology", "cricket"

  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    const { signal } = controller;
    const API_KEY = import.meta.env.VITE_NEWS_API_KEY;


    const fetchSearchResults = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = `https://api.worldnewsapi.com/search-news?api-key=${API_KEY}&language=en&number=12&text=${encodeURIComponent(
          query
        )}`;

        console.log("Fetching search results for:", query);

        const res = await fetch(url, { signal });
        if (!res.ok) throw new Error("Failed to fetch search results");

        const data = await res.json();

        const formatted = (data.news || []).map((article) => ({
          id: article.id || `${query}-${Math.random()}`,
          title: article.title || "Untitled Article",
          description:
            article.summary ||
            article.text?.slice(0, 180) ||
            "No description available.",
          url: article.url,
          image: article.image || "/no-image.jpg",
          date: article.publish_date?.split(" ")[0] || "N/A",
        }));

        setArticles(formatted);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
    return () => controller.abort();
  }, [query]);

  // 🌀 Loading state
  if (loading) {
    return <LoadingSpinner />;
  }

  // ⚠️ Error State
  if (error) {
    return (
      <div className="w-full py-8 text-center text-red-600">
        Error fetching results for "{query}": {error}
      </div>
    );
  }

  // 📰 No Articles Found
  if (!articles || articles.length === 0) {
    return (
      <div className="w-full py-8 text-center text-gray-600">
        No results found for "{query}".
      </div>
    );
  }

  // ✅ Display Articles
  return (
    <div className="w-full mx-auto py-8">
      <h1 className="text-2xl font-bold capitalize mb-6">
        Search Results for “{query}”
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="overflow-hidden"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold line-clamp-2">{article.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-3 mt-2">
                {article.description}
              </p>
              <p className="text-xs text-gray-500 mt-1">{article.date}</p>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 text-sm font-medium mt-3 inline-block hover:underline"
              >
                Read more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchCategory;
