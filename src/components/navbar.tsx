import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { navLinks } from "../constants";

const NavBar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: "nav",
      start: "bottom top",
    });
    navTween.fromTo(
      "nav",
      { backgroundColor: "transparent" },
      {
        backgroundColor: "#00000050",
        backgroundFilter: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      }
    );
  });
  return (
    <nav className="">
      <div className="">
        <a href="#home" className="flex items-center gap-2">
          <img src="./images/logo.png" />
          <p>Tail Hito</p>
        </a>
        <ul className="">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.title}</a>
            </li>
          ))}
        </ul>{" "}
      </div>
    </nav>
  );
};

export default NavBar;
