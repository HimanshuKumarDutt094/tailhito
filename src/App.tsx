import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import CocktailSection from "./components/cocktail";
import Hero from "./components/hero";
import NavBar from "./components/navbar";
gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <CocktailSection />
      <div className="h-[400px]"></div>
    </main>
  );
};

export default App;
