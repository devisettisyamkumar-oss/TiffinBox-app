import Header from "./header/Header";
import Home from "./home/Home";
import PopularDishes from "./popularDishes/PopularDishes";
import BookTable from "./booktable/BookTable";
import Experience from "./experience/Experience";
import Reviews from "./reviews/Reviews";
import Community from "./community/Community";
import Newsletter from "./newsletter/Newsletter";
import Footer from "./footer/Footer";

const App = () => {
  return (
    <>
     <Header />
      <Home />
      <PopularDishes />
      <BookTable />
      <Experience />
      <Reviews />
      <Community />
      <Newsletter />
      <Footer />
    </>
  );
};

export default App;