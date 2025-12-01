import React, { useState, useEffect } from "react";
import img1 from "../assets/Images/img1.jpg";
import img2 from "../assets/Images/img2.jpg";
import img3 from "../assets/Images/img3.jpg";
import img4 from "../assets/Images/img4.jpg";

const Hero = () => {
  const images = [img1, img2, img3, img4];

  const content = [
    {
      title: "Discover the Beauty of Colors",
      subtitle:
        "Every shade tells a different story. Experience vibrant creativity that brings emotions to life.",
    },
    {
      title: "Style That Speaks for You",
      subtitle:
        "Fashion is not just clothing — it's expression. Wear what defines your unique personality.",
    },
    {
      title: "Elegance That Feels Like Art",
      subtitle:
        "Where beauty meets craftsmanship. Designed with passion to add grace to every moment.",
    },
    {
      title: "Bring Creativity Into Life",
      subtitle:
        "Explore limitless imagination. Every creation reflects depth, passion, and vision.",
    },
  ];

  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
      setLoaded(false);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">

      {/* Background Image */}
      <img
        src={images[index]}
        alt="slide"
        onLoad={() => setLoaded(true)}
        className={`absolute top-0 left-0 w-full h-full object-cover transition-all duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* LEFT SIDE CONTENT */}
      <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-8 md:px-20 z-10 text-white">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-xl max-w-xl">
          {content[index].title}
        </h1>

        <p className="text-xl md:text-3xl mb-8 leading-relaxed drop-shadow-md max-w-xl">
          {content[index].subtitle}
        </p>

        <button className="bg-pink-950 text-white font-semibold px-12 py-3 rounded-lg text-lg hover:bg-white/80 hover:text-black transition-all shadow-lg">
          Explore Now
        </button>
      </div>

      {/* Prev Button */}
      <button
        onClick={() => {
          setIndex((prev) => (prev - 1 + images.length) % images.length);
          setLoaded(false);
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 hover:bg-white/70 p-3 rounded-full z-20 text-5xl"
      >
        ❮
      </button>

      {/* Next Button */}
      <button
        onClick={() => {
          setIndex((prev) => (prev + 1) % images.length);
          setLoaded(false);
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white/70 p-3 rounded-full z-20 text-5xl"
      >
        ❯
      </button>
    </div>
  );
};

export default Hero;
