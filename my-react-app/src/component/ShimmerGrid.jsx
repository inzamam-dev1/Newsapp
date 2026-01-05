import ShimmerNewsCard from "./ShimmerNewsCard";

const ShimmerGrid = ({ count = 6 }) => {
  return (
    <div className="news-grid">
      {Array.from({ length: count }).map((_, index) => (
        <ShimmerNewsCard key={index} />
      ))}
    </div>
  );
};

export default ShimmerGrid;
