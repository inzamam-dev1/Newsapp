const Newsitem = ({ title, description, url, src }) => {
  // 🔥 HARD STOP: don't render broken / empty cards
  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    !title.trim() ||
    !description.trim() ||
    !src ||
    src === "null"
  ) {
    return null;
  }

  return (
    <div className="news-card">
      <img
        src={src}
        alt={title}
        loading="lazy"
        className="news-image"
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/600x400?text=No+Image";
        }}
      />

      <div className="news-body">
        <h5 className="news-title">
          {title.length > 50 ? title.slice(0, 50) + "..." : title}
        </h5>

        <p className="news-description">
          {description.length > 90
            ? description.slice(0, 90) + "..."
            : description}
        </p>

        {url && (
          <a
            href={url}
            className="news-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Show more
          </a>
        )}
      </div>
    </div>
  );
};

export default Newsitem;
