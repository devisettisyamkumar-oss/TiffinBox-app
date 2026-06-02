import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-content">
        <h2>Our Experience Chef</h2>

        <p>
          Our chef has years of experience creating delicious dishes
          using fresh ingredients and traditional cooking methods.
        </p>

        <p>
          We focus on quality, taste, and customer satisfaction to
          provide an unforgettable dining experience.
        </p>
      </div>

      <div className="experience-image">
        <img
          src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=800"
          alt="chef"
        />
      </div>
    </section>
  );
};

export default Experience;