import Header from "../features/navigation/Header.jsx";
import Hero from "./home/Hero.jsx";
import FeaturesBar from "./home/FeaturesBar.jsx";
import Collection from "./home/Collection.jsx";
import Featured from "./home/Featured.jsx";
import Categories from "./home/Categories.jsx";

export default function HomePage() {
  return (
    <>
      <Header>
        <Hero />
      </Header>

      <main id="main-content">
        <FeaturesBar />
        <Collection />
        <Featured />
        <Categories />
      </main>
    </>
  );
}
