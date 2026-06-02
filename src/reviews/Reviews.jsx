import "./Reviews.css";

const Reviews = () => {
  const reviewsList = [
  {
    id: 1,
    name: "Sai Teja",
    rating: "★★★★★",
    review:
      "Excellent food quality and quick service. One of the best restaurants I have visited.",
  },
  {
    id: 2,
    name: "Syam Kumar",
    rating: "★★★★★",
    review:
      "The flavours were authentic and the atmosphere was very pleasant.",
  },
  {
    id: 3,
    name: "Uday Kumar",
    rating: "★★★★☆",
    review:
      "Good food, good service, and reasonable prices. Recommended for families.",
  },
];

  return (
    <section className="reviews-section">
      <h2 className="reviews-title">Customer Reviews</h2>

      <div className="reviews-container">
        {reviewsList.map((review) => (
          <div className="review-card" key={review.id}>
            <h3>{review.name}</h3>

            <p className="rating">{review.rating}</p>

            <p>{review.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;