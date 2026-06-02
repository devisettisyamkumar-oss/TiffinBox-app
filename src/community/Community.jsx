import "./Community.css";

const Community = () => {
  const images = [
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
];
  return (
    <section className="community-section">
      <p className="community-subtitle">INSTAGRAM</p>

      <h2 className="community-title">
        JOIN OUR
        <br />
        COMMUNITY
      </h2>

      <div className="community-gallery">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`community-${index}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Community;