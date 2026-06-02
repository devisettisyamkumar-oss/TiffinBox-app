import "./BookTable.css";

const BookTable = () => {
  return (
    <section className="book-table-section" id="about">
      <div className="book-image-container">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
          alt="restaurant"
        />
      </div>

      <div className="book-content">
        <h2>Book a Table & Order Online</h2>

        <p>
          Enjoy a memorable dining experience with your family and friends.
          Reserve your table in advance or place your favorite food order online.
        </p>

        <button>Book Now</button>
      </div>
    </section>
  );
};

export default BookTable;