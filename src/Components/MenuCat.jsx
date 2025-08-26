import React, { useState } from "react";
import MenuItem from "./MenuItem";
import MenuModal from "./PopUp/MenuModal";

// Sample data (can be replaced with API response per category)
const menuItems = [
    {
        id: 1,
        name: "Soft shell crab",
        description: "Chicken, Potato, Salad",
        price: 14,
        images: ["/images/soft1.jpg", "/images/soft2.jpg"],
    },
    {
        id: 2,
        name: "Marinated Grilled Shrimp",
        description: "Fresh Shrimp, Olive Oil, Tomato Sauce",
        price: 11,
        images: ["/images/shrimp1.jpg", "/images/shrimp2.jpg"],
    },
    {
        id: 3,
        name: "Avocado & Mango Salsa",
        description: "Avocado, Mango, Tomatoes",
        price: 16,
        images: ["/images/salsa1.jpg", "/images/salsa2.jpg"],
    },
    {
        id: 4,
        name: "Baked Potato Skins",
        description: "Potatoes, Oil, Garlic",
        price: 10,
        images: ["/images/potato1.jpg", "/images/potato2.jpg"],
    },
];

const MenuCat = ({ title = "Starters", subtitle, menu = menuItems }) => {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="py-8 px-6">
            {/* Divider SVG */}
            <div className="flex items-center justify-center">

                <img src="/divider.svg" alt="divider" className="mb-4 w-32" />
            </div>
            <h2 className="text-3xl font-bold text-center mb-2">{title}</h2>
            {subtitle && (
                <p className="text-center text-gray-500 mb-8">{subtitle}</p>
            )}

            {/* Grid List */}
            <div className="grid md:grid-cols-2 gap-8">
                {menu.map((item) => (
                    <MenuItem key={item.id} item={item} onClick={setSelectedItem} />
                ))}
            </div>

            {/* Reusable Modal */}
            <MenuModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        </div>
    );
};

export default MenuCat;
