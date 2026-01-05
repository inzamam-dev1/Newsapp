import React, { useEffect, useState } from "react";
import Newsitem from "./Newsitem";
import { fetchNews } from "../api/fetchNews";
import ShimmerGrid from "./ShimmerGrid";

export default function NewsBoard({ category }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const finalCategory = category || "general";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setArticles([]); // 🔥 clear old page data

    fetchNews(finalCategory, page)
      .then((data) => {
        const cleanArticles = (data || []).filter(
          (item) =>
            item &&
            item.title?.trim() &&
            item.description?.trim() &&
            item.urlToImage &&
            item.url
        );

        setArticles(cleanArticles);
      })
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [category, page]);
   if (loading) {
    return <ShimmerGrid count={6} />;
  }

  return (
    <div className="news-board">

      {/* Cards */}
      {!loading && (
        <div className="news-list">
          {articles.map((news,index) => (
            <Newsitem
              key={`${news.url}-${index}`}   // 🔥 stable key
              title={news.title}
              description={news.description}
              src={news.urlToImage}
              url={news.url}
            />
          ))}
        </div>
      )}

      {/* Loading */}
      {loading && <p className="loading">Loading news...</p>}

      {/* No Data */}
      {!loading && articles.length === 0 && (
        <p className="no-news">No news found</p>
      )}

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          disabled={page === 1 || loading}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          disabled={loading || articles.length === 0}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>

    </div>
  );
}
