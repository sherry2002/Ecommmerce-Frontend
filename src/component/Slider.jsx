import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import "./style.css";
import SlideItem from "./SlideItem";

const slides = [
  {
    image:
      "https://www.sliderrevolution.com/wp-content/uploads/revslider/Urban-Oven-Pizza-Slider-Template/neapolitan.png",
    backgroundImage:
      "https://res.cloudinary.com/dgbcu3367/image/upload/v1748070663/May_24_2025_12_10_22_PM_vulatj.png",
    text: "Neapolitan",
  },
  {
    image:
      "https://www.sliderrevolution.com/wp-content/uploads/revslider/Urban-Oven-Pizza-Slider-Template/supreme-pizza.png",
    backgroundImage:
      "https://res.cloudinary.com/dgbcu3367/image/upload/v1748070600/ChatGPT_Image_May_24_2025_12_08_11_PM_aoa8xx.png",
    text: "Supreme",
  },
  {
    image:
      "https://www.sliderrevolution.com/wp-content/uploads/revslider/Urban-Oven-Pizza-Slider-Template/peperoni.png",
    backgroundImage:
      "https://res.cloudinary.com/dgbcu3367/image/upload/v1748070663/May_24_2025_12_10_22_PM_vulatj.png",
    text: "Pepperoni",
  },
];

const Slider = () => {
  const [index, setIndex] = useState(0);
  const imageRef = useRef();
  const iconRef = useRef([]);
  const textRef = useRef();
  const colorRef = useRef();

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { x: 0, rotate: 0, opacity: 1 },
        {
          x: 0,
          rotate: 360,
          opacity: 1,
          duration: 9,
          ease: "Power1.easeInOut",
          repeat: -1,
          yoyo: true,
        }
      );
    }
    if (iconRef.current) {
      gsap.fromTo(
        iconRef.current,
        { x: 0, opacity: 1 },
        {
          x: 0,
          opacity: 1,
          duration: 4,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1,
        }
      );
    }
  }, []);

  const animateSlide = (nextIndex, direction = "right") => {
    const textFrom =
      direction === "right"
        ? { x: "100%", y: 0, opacity: 1 }
        : { x: "-100%", y: 0, opacity: 1 };

    // gsap.to([imageRef.current, iconRef.current, textRef.current], {
    //   opacity: 0.9,
    //   duration: 0.5,
    //   onComplete: () => {

    //     setIndex(nextIndex);
    //     gsap.fromTo(
    //       imageRef.current,
    //       { x: direction === 'right' ? '-100%' : '100%',  rotate: direction === 'right' ? -360 : 360, opacity: 1 },
    //       { x: '0%', rotate: 0, opacity: 1, duration: 0.7, ease: 'linear' }
    //     );

    //     iconRef.current.forEach((ref, i) => {
    //       if (ref) {
    //         gsap.fromTo(
    //           ref,
    //           {
    //             x:  direction === 'right' ? '-35%' : "35%",
    //             rotate: direction === 'right' ? -360 : 360,
    //             opacity: 1,
    //           },
    //           {
    //             x: '0%',
    //             rotate: 0,
    //             opacity: 1,
    //             duration: 0.6,
    //             ease: 'linear',
    //           }
    //         );
    //       }
    //     });

    //     gsap.fromTo(
    //       colorRef.current,
    //       {
    //         y: "100%",
    //       },
    //       {
    //         y: "0%",
    //         duration: 0.5,
    //         ease: 'power2.out'
    //       }
    //     );

    //     // Animate text in (opposite direction)
    //     gsap.fromTo(
    //       textRef.current,
    //       textFrom,
    //       {
    //         x: 0,
    //         y: 0,
    //         opacity: 1,
    //         duration: 0.75,
    //         delay:0.1,
    //         ease: 'linear',
    //       }
    //     );
    //   }
    // });

    // Collect only DOM nodes, not arrays
    const targets = [
      imageRef.current,
      ...(Array.isArray(iconRef.current) ? iconRef.current : [iconRef.current]),
      textRef.current,
    ].filter(Boolean); // remove null/undefined

    gsap.to(targets, {
      opacity: 0.9,
      duration: 0.5,
      onComplete: () => {
        setIndex(nextIndex);

        // ✅ Animate image if exists
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            {
              x: direction === "right" ? "-100%" : "100%",
              rotate: direction === "right" ? -360 : 360,
              opacity: 1,
            },
            { x: "0%", rotate: 0, opacity: 1, duration: 0.7, ease: "linear" }
          );
        }

        // ✅ Animate icons if it's an array
        if (iconRef.current && Array.isArray(iconRef.current)) {
          iconRef.current.forEach((ref) => {
            if (ref) {
              gsap.fromTo(
                ref,
                {
                  x: direction === "right" ? "-35%" : "35%",
                  rotate: direction === "right" ? -360 : 360,
                  opacity: 1,
                },
                {
                  x: "0%",
                  rotate: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "linear",
                }
              );
            }
          });
        }

        // ✅ Animate color
        if (colorRef.current) {
          gsap.fromTo(
            colorRef.current,
            { y: "100%" },
            { y: "0%", duration: 0.5, ease: "power2.out" }
          );
        }

        // ✅ Animate text
        if (textRef.current) {
          gsap.fromTo(textRef.current, textFrom, {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.1,
            ease: "linear",
          });
        }
      },
    });
  };

  const next = () => animateSlide((index + 1) % slides.length, "right");
  const prev = () =>
    animateSlide((index - 1 + slides.length) % slides.length, "left");

  return (
    <div className="slider-wrapper">
      <div className="nav left" onClick={prev}>
        <i className="fa fa-arrow-left"></i>
      </div>
      <div className="nav right" onClick={next}>
        <i class="fa fa-arrow-right" aria-hidden="true"></i>
      </div>
      <div
        className="slider"
        style={{
          backgroundImage: `url(${slides[index].backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          ref={colorRef}
          className="half-bg"
          style={{
            backgroundColor: `${
              slides[index]?.bgColor ? slides[index].bgColor : ""
            }`,
          }}
        ></div>
        <SlideItem
          image={slides[index]?.image}
          text={slides[index]?.text}
          imageRef={imageRef}
          iconRef={iconRef}
          textRef={textRef}
          icons={slides[index]?.icons}
        />
      </div>
    </div>
  );
};

export default Slider;
