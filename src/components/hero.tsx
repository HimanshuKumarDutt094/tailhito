import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });
  useGSAP(() => {
    const heroSplit = new SplitText(".title", {
      type: "chars,words",
    });

    const paraSplit = new SplitText(".subtitle", {
      type: "lines",
    });

    heroSplit.chars.forEach((c) => c.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });
    gsap.from(paraSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });
    gsap
      .timeline({
        scrollTrigger: {
          scrub: true,
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0);
    const startVal = isMobile ? "top 50%" : "center 60%";
    const endVal = isMobile ? "120% top" : "bottom top";
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        scrub: true,
        pin: true,
        start: startVal,
        end: endVal,
      },
    });
    if (videoRef.current) {
      videoRef.current.onloadedmetadata = () => {
        tl.to(videoRef.current, {
          currentTime: videoRef.current?.duration,
        });
      };
    }
  }, []);
  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">Tail Hito</h1>
        <img
          src="/images/hero-left-leaf.png"
          className="left-leaf"
          alt="left-leaf"
        />

        <img
          src="/images/hero-right-leaf.png"
          className="right-leaf"
          alt="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Cool. crisp. Classy</p>
              <p className="subtitle">
                Sip the spirit <br /> of Summer
              </p>
            </div>
            <div className="view-cocktails">
              <p className="subtitle">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <a href="#cocktails"> View Cocktails</a>
            </div>
          </div>
        </div>
      </section>
      <div className="video absolute inset-0">
        <video
          src="/videos/output.mp4"
          preload="auto"
          muted
          playsInline
          ref={videoRef}
        />
      </div>
    </>
  );
};

export default Hero;
