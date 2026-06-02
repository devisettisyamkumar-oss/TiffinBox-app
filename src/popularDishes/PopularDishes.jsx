import { useEffect, useState } from "react";
import "./PopularDishes.css";

const PopularDishes = () => {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    fetch(
      "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/5ba7588b-5c53-4aef-a473-b5eaf2e6dca4_food.json"
    )
      .then((response) => response.json())
      .then((data) => {
        setDishes(data);
      });
  }, []);

  return (
    <section className="popular-dishes" id="menu">
      <h2>Popular Dishes</h2>

      <div className="dish-container">
        {dishes.map((dish) => (
          <div className="dish-card" key={dish.id}>
            <img src={dish.image} alt={dish.dish_name} />

            <h3>{dish.dish_name}</h3>

            <p>
              {dish.currency}
              {dish.price}
            </p>

            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularDishes;