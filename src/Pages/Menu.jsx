import React, { useEffect, useRef, useState } from 'react'
import Banner from '../Components/Banner'
import Hero from '../Components/Hero'
import MenuCat from '../Components/MenuCat'
import useMenu from '../Zustand/Menu'
import { IoFastFoodOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
// import { IoFastFoodOutline } from "react-icons/io5";

const Menu = () => {
  const { data, loading, error, fetchMenu } = useMenu();
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchMenu();
  }, []);

  const Beverages = data?.restaurant?.menu?.beverages || [];
  const Breakfast = data?.restaurant?.menu?.breakfast || [];
  const Desserts = data?.restaurant?.menu?.desserts || [];
  const Dinner = data?.restaurant?.menu?.dinner || [];

  // ✅ Refs for scrolling
  const beveragesRef = useRef(null);
  const breakfastRef = useRef(null);
  const dinnerRef = useRef(null);
  const dessertsRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  // ✅ Filter function
  const filterMenu = (items) =>
    items.filter((item) =>
      item?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="flex flex-col relative">
      <Hero
        title="Menu thumbs"
        subtitle="Cooking delicious and tasty food since 2005"
        backgroundImage="/bg.jpg"
      />

      {/* ✅ Search bar */}
      <div className="sticky top-0 z-40  backdrop-blur-md p-4 flex justify-center">
        <input
          type="text"
          placeholder="Search for dishes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-xl px-4 py-2 border-b border-gray-300 focus:outline-none "
        />
      </div>

      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {/* ✅ Sections with refs */}
      {filterMenu(Beverages).length > 0 && (
        <div ref={beveragesRef}>
          <MenuCat
            menu={filterMenu(Beverages)}
            title="Beverages"
            subtitle="Cum doctus civibus efficiantur in imperdiet"
          />
        </div>
      )}

      {filterMenu(Breakfast).length > 0 && (
        <div ref={breakfastRef}>
          <MenuCat
            menu={filterMenu(Breakfast)}
            title="Breakfast"
            subtitle="Cum doctus civibus efficiantur in imperdiet"
          />
        </div>
      )}

      <div className="p-4">
        <Banner />
      </div>

      {filterMenu(Dinner).length > 0 && (
        <div ref={dinnerRef}>
          <MenuCat
            menu={filterMenu(Dinner)}
            title="Dinner"
            subtitle="Cum doctus civibus efficiantur in imperdiet"
          />
        </div>
      )}

      {filterMenu(Desserts).length > 0 && (
        <div ref={dessertsRef}>
          <MenuCat
            menu={filterMenu(Desserts)}
            title="Desserts"
            subtitle="Cum doctus civibus efficiantur in imperdiet"
          />
        </div>
      )}

      {/* ✅ Floating Category Selector */}
   // Inside your Menu component
<div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="mb-3 flex flex-col gap-2 bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-4"
      >
        {Beverages.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection(beveragesRef)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition-all"
          >
            Beverages
          </motion.button>
        )}
        {Breakfast.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection(breakfastRef)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition-all"
          >
            Breakfast
          </motion.button>
        )}
        {Dinner.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection(dinnerRef)}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition-all"
          >
            Dinner
          </motion.button>
        )}
        {Desserts.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection(dessertsRef)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md transition-all"
          >
            Desserts
          </motion.button>
        )}
      </motion.div>
    )}
  </AnimatePresence>

  {/* Toggle Button */}
  <motion.button
    onClick={() => setOpen(!open)}
    className="w-14 h-14 rounded-full bg-amber-500 hover:bg-amber-600 flex items-center justify-center text-white shadow-2xl transition-all"
    animate={{ rotate: open ? 45 : 0 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
  >
    <IoFastFoodOutline size={28} />
  </motion.button>
</div>
    </div>
  );
};

export default Menu;
