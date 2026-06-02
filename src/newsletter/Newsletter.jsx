import "./Newsletter.css";

const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="newsletter-logo">
        <h2>TiffinBox</h2>
      </div>

      <h3>
        SUBSCRIBE TO
        <br />
        OUR NEWSLETTER
      </h3>

      <div className="newsletter-form">
        <input
          type="email"
          placeholder="Email Address"
        />

        <button>Subscribe</button>
      </div>
    </section>
  );
};

export default Newsletter;