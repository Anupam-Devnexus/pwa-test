import React, { useEffect, useState } from "react";
import useMenu from "../Zustand/Menu";
import ProductCard2 from "./ProductCard2";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter } from "react-icons/fi";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
};

const MenuComponent = () => {
  const { data, error, loading, fetchMenu } = useMenu();

  // Filters
  const [vegFilter, setVegFilter] = useState("all"); // all | veg | nonveg
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [spiceLevel, setSpiceLevel] = useState("all");

  // Drawer
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchMenu();
  }, []);

  // Collect menu items from API
  const menuItems = data?.restaurant?.menu
    ? Object.entries(data.restaurant.menu).flatMap(([cat, items]) =>
        items.map((item) => ({ ...item, category: cat }))
      )
    : [];

  // Apply filters
  const filteredItems = menuItems.filter((item) => {
    if (vegFilter === "veg" && !item.veg) return false;
    if (vegFilter === "nonveg" && item.veg) return false;
    if (category !== "all" && item.category !== category) return false;
    if (item.price < priceRange[0] || item.price > priceRange[1]) return false;
    if (spiceLevel !== "all" && item.spice_level !== spiceLevel) return false;
    return true;
  });

  // Extract unique categories
  const categories = ["all", ...Object.keys(data?.restaurant?.menu || {})];

  // Filter UI (reusable for desktop + drawer)
  const FilterUI = (
    <div className=" flex-col space-y-2.5 sm:grid sm:grid-cols-4 gap-6">
      {/* Veg/Nonveg */}
      <select
        value={vegFilter}
        onChange={(e) => setVegFilter(e.target.value)}
        className="border-b cursor-pointer p-2"
      >
        <option value="all">All</option>
        <option value="veg">Veg</option>
        <option value="nonveg">Non-Veg</option>
      </select>

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border-b cursor-pointer p-2"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      {/* Price Range */}
      <div className="flex flex-col">
        <label className="text-sm text-gray-600">
          Price: ₹{priceRange[0]} - ₹{priceRange[1]}
        </label>
        <input
          type="range"
          min="0"
          max="500"
          step="10"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full"
        />
      </div>

      {/* Spice Level */}
      <select
        value={spiceLevel}
        onChange={(e) => setSpiceLevel(e.target.value)}
        className="border-b p-2 cursor-pointer"
      >
        <option value="all">All Spice</option>
        <option value="Mild">Mild 🌱</option>
        <option value="Medium">Medium 🌶</option>
        <option value="Hot">Hot 🔥</option>
      </select>
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-gray-50 py-6 px-4 md:px-12">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Menu
          </h1>
          <p className="text-gray-500 mt-2">
            Use filters to explore dishes based on your taste.
          </p>
        </motion.div>

        {/* Filters (Desktop) */}
        <div className="hidden md:block mb-10 p-4">
          <div className="flex flex-wrap gap-4 justify-center">{FilterUI}</div>
        </div>

        {/* Floating Filter Button (Mobile) */}
        <button
          onClick={() => setShowFilters(true)}
          className="md:hidden fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50"
        >
          <FiFilter size={24} />
        </button>

        {/* Drawer (Mobile) */}
        <AnimatePresence>
          {showFilters && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black z-40"
                onClick={() => setShowFilters(false)}
              />
              {/* Drawer */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="fixed top-0 right-0 w-3/4 h-full bg-white shadow-xl p-6 z-50 flex flex-col"
              >
                <h2 className="text-xl font-semibold mb-4">Filters</h2>
                <div className="flex-1 overflow-y-auto">{FilterUI}</div>
                <button
                  onClick={() => setShowFilters(false)}
                  className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg"
                >
                  Apply Filters
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Loading */}
        {loading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"
          />
        )}

        {/* Error */}
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-red-600 font-medium"
          >
            {error}
          </motion.p>
        )}

        {/* Menu Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item) => (
            <motion.div key={item._id} variants={cardVariants}>
              <ProductCard2 product={item} />
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {!loading && filteredItems.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No items match your filters 🍽
          </p>
        )}
      </div>
    </div>
  );
};

export default MenuComponent;
