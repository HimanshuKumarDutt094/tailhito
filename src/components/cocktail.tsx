import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cocktailLists, mockTailLists } from "../constants";

const CocktailSection = () => {
  useGSAP(() => {
    const prlxTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#cocktails",
        scrub: true,
        start: "top 30%",
        end: "bottom 80%",
      },
    });

    prlxTl
      .from("#c-right-leaf", { x: 100, y: 100 })
      .from("#c-left-leaf", { x: -100, y: 100 });
  });
  return (
    <section id="cocktails" className="noisy">
      <img
        src="/images/cocktail-left-leaf.png"
        id="c-left-leaf"
        alt="left-leaf"
      />
      <img
        src="/images/cocktail-right-leaf.png"
        id="c-right-leaf"
        alt="right-leaf"
      />
      <div className="list">
        <div className="popular">
          <h2>Mossst popular cocktails</h2>
          <ul>
            {cocktailLists.map((c) => (
              <li key={c.name}>
                <div className="md:me-28">
                  <h3>{c.name}</h3>
                  <p>
                    {c.country} | {c.detail}
                  </p>
                </div>
                <span>-{c.price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="radial-gradient"></div>
        <div className="loved">
          <h2>Mossst loved mocktails</h2>
          <ul>
            {mockTailLists.map((m) => (
              <li key={m.name}>
                <div className="md:me-28">
                  <h3>{m.name}</h3>
                  <p>
                    {m.country}|{m.detail}
                  </p>
                </div>
                <span>-{m.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CocktailSection;
