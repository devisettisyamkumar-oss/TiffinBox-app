import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
       <h1 className="home-title">
  Taste The Best Food In Town
</h1>
        <p>
          Discover delicious meals prepared with fresh ingredients
          and served with love.
        </p>

        <button className="home-btn">
          Explore Menu
        </button>
      </div>

      <div className="home-image-container">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
          alt="food"
          className="home-image"
        />
      </div>
    </section>
  );
};

export default Home;