import React, { useEffect } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import useMenu from "../Zustand/Menu";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSlider = () => {
  const { data, fetchMenu } = useMenu();

  useEffect(() => {
    fetchMenu();
  }, []);
//   console.log(data)

  // Collect slides from API data
  const slides = [
    {
      image: data?.restaurant?.menu?.beverages?.[0]?.images?.[0],
      name: data?.restaurant?.menu?.beverages?.[0]?.name,
      desc: data?.restaurant?.menu?.beverages?.[0]?.description
    },
    {
      image: data?.restaurant?.menu?.dinner?.[0]?.images?.[0],
      name: data?.restaurant?.menu?.dinner?.[0]?.name,
      desc: data?.restaurant?.menu?.dinner?.[0]?.description
    },
    {
      image: data?.restaurant?.menu?.breakfast?.[0]?.images?.[0],
      name: data?.restaurant?.menu?.breakfast?.[0]?.name,
      desc: data?.restaurant?.menu?.dinner?.[0]?.description

    },
    {
      image: data?.restaurant?.menu?.desserts?.[0]?.images?.[0],
      name: data?.restaurant?.menu?.desserts?.[0]?.name,
      desc: data?.restaurant?.menu?.dinner?.[0]?.description

    },
  ].filter((item) => item.image);


  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden">
      <Slider {...settings} className="h-full">
        {slides.map((slide, idx) => (
          <div key={idx} className="relative h-[70vh] md:h-[90vh]">
            {/* Background with Ken Burns effect */}
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.01 }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col justify-center items-end text-right text-white px-6 md:px-20"
              >
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
                  {slide.name}
                </h1>
                <p className="mt-4 text-base sm:text-lg md:text-xl opacity-90 max-w-md">
                  {slide.desc}
                </p>
                <button className="mt-6 px-6 py-3 bg-amber-600 hover:bg-amber-700 rounded-md font-semibold text-sm md:text-base">
                  Read more
                </button>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;