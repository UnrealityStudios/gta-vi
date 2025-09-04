import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;
    gsap.to(".main", { scale: 1, rotate: 0, duration: 2, delay: "-1", ease: "Expo.easeInOut" });
    gsap.to(".sky", { scale: 1.1, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });
    gsap.to(".bg", { scale: 1.1, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });
    gsap.to(".character", {
      scale: 0.9,
      x: "-50%",
      bottom: "-68%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
    gsap.to(".text", { scale: 1, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });

    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", { x: `${xMove * 0.7}%` });
      gsap.to(".sky", { x: xMove });
      gsap.to(".bg", { x: xMove * 2.8 });
    });
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7] md:rotate-[-5deg] md:scale-[1.2] sm:scale-100 sm:rotate-0">
          <div className="landing overflow-hidden relative w-full h-screen bg-black">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-6 px-6 md:py-10 md:px-10">
              <div className="logo flex gap-5 md:gap-7">
                <div className="lines flex flex-col gap-[4px] md:gap-[5px]">
                  <div className="line w-12 h-1.5 md:w-15 md:h-2 bg-white"></div>
                  <div className="line w-7 h-1.5 md:w-8 md:h-2 bg-white"></div>
                  <div className="line w-4 h-1.5 md:w-5 md:h-2 bg-white"></div>
                </div>
                <h3 className="text-2xl md:text-4xl -mt-1 md:-mt-[8px] leading-none text-white">
                  Rockstar
                </h3>
              </div>
            </div>

            <div className="imagesdiv relative overflow-hidden w-full h-screen">
              <img
                className="absolute sky scale-[1.3] md:scale-[1.5] rotate-[-10deg] md:rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="absolute scale-[1.5] md:scale-[1.8] rotate-[-2deg] md:rotate-[-3deg] bg top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
              <div className="text text-white flex flex-col gap-1 md:gap-3 absolute top-5 md:top-10 left-1/2 -translate-x-1/2 scale-[1.1] md:scale-[1.4] rotate-[-5deg] md:rotate-[-10deg]">
                <h1 className="text-[4rem] md:text-[8rem] lg:text-[12rem] leading-none -ml-10 md:-ml-20 lg:-ml-40">
                  grand
                </h1>
                <h1 className="text-[4rem] md:text-[8rem] lg:text-[12rem] leading-none ml-10 md:ml-20">
                  theft
                </h1>
                <h1 className="text-[4rem] md:text-[8rem] lg:text-[12rem] leading-none -ml-10 md:-ml-20 lg:-ml-40">
                  auto
                </h1>
              </div>
              <img
                className="absolute character -bottom-[120%] md:-bottom-[150%] left-1/2 -translate-x-1/2 scale-[2] md:scale-[3] rotate-[-10deg] md:rotate-[-20deg]"
                src="./girlbg.png"
                alt=""
              />
            </div>

            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-8 px-6 md:py-15 md:px-10 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-3 md:gap-4 items-center">
                <i className="text-2xl md:text-4xl ri-arrow-down-line"></i>
                <h3 className="text-base md:text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute h-[40px] md:h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          <div className="w-full h-auto md:h-screen flex flex-col md:flex-row items-center justify-center bg-black">
            <div className="limg relative w-full md:w-1/2 h-[300px] md:h-full">
              <img
                className="absolute scale-[1.1] md:scale-[1.3] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./imag.png"
                alt=""
              />
            </div>
            <div className="rg w-full md:w-[30%] p-8 md:py-30 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl lg:text-8xl">Still Running,</h1>
              <h1 className="text-4xl md:text-6xl lg:text-8xl">Not Hunting</h1>
              <p className="my-2">________________________________</p>
              <p className="text-sm md:text-base">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
                esse nihil consectetur suscipit id quasi temporibus sit nostrum
                architecto laudantium totam, hic ratione quia eaque et explicabo
                consequuntur dolores tempora.
              </p>
            </div>
          </div>

          <footer className="w-full bg-[#0a0a0a] text-white py-6 md:py-8 mt-10 md:mt-20 border-t border-gray-700 relative z-10">
            <div className="flex flex-col items-center justify-center gap-3">
              <div className="w-16 md:w-20 h-[2px] md:h-[3px] bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 rounded-full mb-3 md:mb-4"></div>
              <p className="text-sm md:text-lg font-light text-center">
                Made by <span className="font-semibold text-pink-400">Rishit</span> using{" "}
                <span className="text-red-500">❤️</span> and lots of{" "}
                <span className="text-amber-400">☕ Coffee</span>!
              </p>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;
