import Marquee from "../components/common/Marquee.jsx";
import Hero from "./home/Hero.jsx";
import Categories from "./home/Categories.jsx";
import Featured from "./home/Featured.jsx";
import Collection from "./home/Collection.jsx";

export default function HomePage() {
  return (
    <>
      <Marquee />
      <Hero />
      <Categories />
      <Featured />
      <Collection />
    </>
  );
}