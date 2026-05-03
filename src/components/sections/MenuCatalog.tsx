import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChefHat, LeafyGreen, Phone } from "lucide-react";

type MenuItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  ingredients: string[];
  preparationNotes: string;
  image: string;
  price?: string;
};

const menuCardImages = [
  "menu-pdf-page-1.jpg",
  "menu-pdf-page-2.jpg",
  "menu-pdf-page-3.jpg",
  "menu-pdf-page-4.jpg",
  "menu-pdf-page-5.jpg",
  "menu-pdf-page-6.jpg",
  "menu-pdf-page-7.jpg",
  "menu-pdf-page-8.jpg",
  "WhatsApp Image 2026-04-21 at 10.44.43 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.45 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.45 PM (2).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.46 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.47 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.48 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.49 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.50 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.50 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.51 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.52 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.53 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.53 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.55 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.55 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.56 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.56 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.58 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.58 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.59 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.59 PM (2).jpeg",
  "WhatsApp Image 2026-04-21 at 10.44.59 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.45.00 PM (1).jpeg",
  "WhatsApp Image 2026-04-21 at 10.45.00 PM (2).jpeg",
  "WhatsApp Image 2026-04-21 at 10.45.00 PM.jpeg",
  "WhatsApp Image 2026-04-21 at 10.45.01 PM.jpeg"
];

const menuDetails: Record<string, Partial<MenuItem>> = {
  "WhatsApp Image 2026-04-21 at 10.44.43 PM.jpeg": {
    title: "Royal Mushroom Biryani Dinner",
    description: "A signature dinner menu featuring Mushroom Dum Biryani, Coin Parotta, and Kadai Paneer, complemented by Rasmalai and Kesar Badam Halwa.",
    ingredients: ["Mushroom Dum Biryani", "Coin Parotta", "Kadai Paneer", "Rasmalai", "Kesar Badam Halwa"],
    preparationNotes: "Meticulously prepared for large gatherings, focusing on maintaining authentic flavors across all items in this signature set."
  },
  "WhatsApp Image 2026-04-21 at 10.44.45 PM (1).jpeg": {
    title: "Coin Parotta & Mushroom Biryani Set",
    description: "A hearty dinner combo featuring signature Coin Parottas, Mushroom Biryani, and traditional Veg Paya.",
    ingredients: ["Coin Parotta", "Mushroom Biryani", "Veg Paya", "Bisibelebath", "Curd Rice Jamun"],
    preparationNotes: "A versatile menu designed for evening gatherings, focusing on light yet fulfilling traditional preparations."
  },
  "WhatsApp Image 2026-04-21 at 10.44.45 PM (2).jpeg": {
    title: "Grand Wedding Fusion Banquet",
    description: "An expansive banquet featuring Veg Mutton Biryani, Elaneer Idli with Veg Fish Kuzhambu, and traditional Vatha Kuzhambu.",
    ingredients: ["Veg Mutton Biryani", "Elaneer Idli", "Veg Fish Kuzhambu", "Vatha Kuzhambu"],
    preparationNotes: "A symphony of flavors balancing the six tastes. Each vegetable is sourced daily from local organic farms to ensure peak freshness for the evening service."
  },
  "WhatsApp Image 2026-04-21 at 10.44.46 PM.jpeg": {
    title: "Jackfruit Biryani Special",
    description: "A unique dinner selection featuring Jackfruit (Palakkai) Biryani, Paneer Tikka, and Paneer Butter Masala.",
    ingredients: ["Jackfruit Biryani", "Paneer Tikka", "Paneer Butter Masala", "Onion Podi Uthappam"],
    preparationNotes: "Our sweets and specialty biryanis are prepared using age-old techniques without any artificial colors or preservatives."
  },
  "WhatsApp Image 2026-04-21 at 10.44.47 PM.jpeg": {
    title: "Engagement Gourmet Spread",
    description: "A sophisticated menu starting with Chocolate Milkshakes and featuring Jackfruit Biryani and Mini Masal Dosas.",
    ingredients: ["Chocolate Milkshake", "Jackfruit Biryani", "Mini Masal Dosa", "Elaneer Idli", "Veg Fish Kuzhambu"],
    preparationNotes: "Balances traditional favorites with modern presentation, ensuring every guest finds something delightful."
  },
  "WhatsApp Image 2026-04-21 at 10.44.48 PM.jpeg": {
    title: "Executive Signature Dinner",
    description: "A premium corporate dinner featuring Palakkai Dum Biryani, Mushroom Pepper Gravy, and Dry Fruit Barfi.",
    ingredients: ["Palakkai Dum Biryani", "Mushroom Pepper Gravy", "Dry Fruit Barfi", "Elaneer Payasam"],
    preparationNotes: "Designed for easy dining during networking. Focuses on light but fulfilling items that maintain energy throughout the evening."
  },
  "WhatsApp Image 2026-04-21 at 10.44.49 PM.jpeg": {
    title: "Sattvic Inspired Celebration",
    description: "A flavorful yet pure dinner featuring Mushroom Dum Biryani, Rumali Roti, and appetizers like Baby Corn 65.",
    ingredients: ["Mushroom Dum Biryani", "Rumali Roti", "Baby Corn 65", "Veg Lollipop", "Mini Idli Sambar"],
    preparationNotes: "Prepared in a separate, sanctified section of our kitchen with utmost purity and adherence to ritual standards."
  },
  "WhatsApp Image 2026-04-21 at 10.44.50 PM (1).jpeg": {
    title: "Madras Night Dinner",
    description: "Traditional dinner favorites that capture the heart of Chennai's culinary scene.",
    ingredients: ["Special Variety Rice", "Side Gravies", "Signature Podi", "Madras Specialties"],
    preparationNotes: "Features our secret 'Podid' blend and specialized evening preparations that have been a family secret for three generations."
  },
  "WhatsApp Image 2026-04-21 at 10.44.50 PM.jpeg": {
    title: "Imperial Reception Gala",
    description: "Our most expansive reception menu featuring Lychee Rabri, Veg Prawn 65, and signature Veg Mutton Dum Biryani.",
    ingredients: ["Lychee Rabri", "Veg Prawn 65", "Veg Mutton Dum Biryani", "Fried Parotta"],
    preparationNotes: "Managed by a team of 15+ chefs to ensure consistent quality and speedy service even for large guest lists."
  },
  "WhatsApp Image 2026-04-21 at 10.44.51 PM.jpeg": {
    title: "Elite Banana Leaf Dinner",
    description: "A high-end dinner experience featuring Palakkai (Jackfruit) Biryani, Rose Halwa, and a selection of exotic fruit juices.",
    ingredients: ["Palakkai Biryani", "Rose Halwa", "Guava Juice", "Paneer Butter Masala"],
    preparationNotes: "Strict sequence of serving followed as per heritage protocols to ensure optimal digestion and taste experience."
  },
  "WhatsApp Image 2026-04-21 at 10.44.52 PM.jpeg": {
    title: "Housewarming Luxury Buffet",
    description: "A celebratory feast featuring Bun Parotta, Heart-shaped Jalebi, and a unique Veg Omelette.",
    ingredients: ["Bun Parotta", "Heart Jalebi", "Veg Omelette", "Mushroom Dum Biryani"],
    preparationNotes: "We recreate the warmth of a home kitchen with the precision of master catering."
  },
  "WhatsApp Image 2026-04-21 at 10.44.53 PM (1).jpeg": {
    title: "Classic Evening High-Tea",
    description: "A sophisticated evening menu featuring Baklava, Cheese Corn Nuggets, and Cashew Pepper Gravy.",
    ingredients: ["Baklava", "Cheese Corn Nuggets", "Cashew Pepper Gravy", "Mutton Mock Biryani"],
    preparationNotes: "Snacks are prepared on-site to ensure they reach your guests piping hot and crispy."
  },
  "WhatsApp Image 2026-04-21 at 10.44.53 PM.jpeg": {
    title: "Golden Celebration Banquet",
    description: "A royal dinner set featuring Malai Rolls, Jackfruit Biryani, and Rumali Roti, crafted for milestone celebrations.",
    ingredients: ["Malai Roll", "Jackfruit Biryani", "Rumali Roti", "Elaneer Payasam"],
    preparationNotes: "A nostalgic menu designed to celebrate milestones with the flavors of a lifetime."
  },
  "WhatsApp Image 2026-04-21 at 10.44.55 PM (1).jpeg": {
    title: "Exotic Fusion Banquet",
    description: "A modern gala menu featuring Strawberry Milkshakers, Baklava, and adventurous dishes like Brinjal Dalcha.",
    ingredients: ["Strawberry Milkshake", "Baklava", "Brinjal Dalcha", "Veg Mutton Mock Biryani"],
    preparationNotes: "Focuses on natural hydrators and cooling spices like cardamom and poppy seeds."
  },
  "WhatsApp Image 2026-04-21 at 10.44.55 PM.jpeg": {
    title: "Signature Wedding Dinner A",
    description: "Our most popular wedding package featuring Jackfruit Biryani, Heart-shaped Idlis, and a delightful mix of starters.",
    ingredients: ["Jackfruit Biryani", "Heart Idli", "Spring Roll", "Mawa Gulab Jamun"],
    preparationNotes: "Our base premium package that offers the perfect balance of variety and value."
  },
  

  "WhatsApp Image 2026-04-21 at 10.44.58 PM (1).jpeg": {
    title: "Fusion Appetizer Night",
    description: "A modern evening menu featuring Cheese Balls, Kuzhi Paniyaram, and Mini Masala Dosas.",
    ingredients: ["Cheese Ball", "Kuzhi Paniyaram", "Mini Masala Dosa", "Strawberry Milkshake"],
    preparationNotes: "Designed for standing cocktail parties and quick-bite receptions."
  },
  "WhatsApp Image 2026-04-21 at 10.44.58 PM.jpeg": {
    title: "Mushroom Biryani Royal Set",
    description: "A royal South Indian dinner featuring Mushroom Dum Biryani, Rumali Roti, and gourmet appetizers.",
    ingredients: ["Mushroom Dum Biryani", "Rumali Roti", "Paneer Tikka", "Cheese Corn Nuggets"],
    preparationNotes: "A gourmet journey back to the roots of South Indian culinary heritage."
  },
  "WhatsApp Image 2026-04-21 at 10.44.59 PM (1).jpeg": {
    title: "Rose Malai Sandwich Special",
    description: "Highlighting our signature sweets like Rose Malai Sandwich and Kasi Halwa for evening receptions.",
    ingredients: ["Rose Malai Sandwich", "Kasi Halwa", "Veg Prawn Fry", "Basmati Payasam"],
    preparationNotes: "Temperature-controlled to ensure every dessert is served at its optimal state."
  },
  "WhatsApp Image 2026-04-21 at 10.44.59 PM (2).jpeg": {
    title: "Lychee Rabri Reception Set",
    description: "A specialty reception menu featuring Lychee Rabri and premium Paneer fingers.",
    ingredients: ["Lychee Rabri", "Paneer Finger", "Mojito", "Veg Mutton Dum Biryani"],
    preparationNotes: "The pinnacle of our catering experience, featuring our most awarded dishes."
  },
  "WhatsApp Image 2026-04-21 at 10.44.59 PM.jpeg": {
    title: "Heart-Shaped Idli Banquet",
    description: "A unique celebratory menu featuring our signature heart-shaped Idlis and Vatha Kuzhambu.",
    ingredients: ["Heart Idli", "Vatha Kuzhambu", "Jackfruit Biryani", "Mango Rolls"],
    preparationNotes: "We value every guest's feedback to maintain our 40-year legacy of excellence."
  },
  "WhatsApp Image 2026-04-21 at 10.45.00 PM (1).jpeg": {
    title: "Grand Finale Sweets",
    description: "The most indulgent sweets to conclude a royal banquet experience, featuring Kaju Katli and Badam Halwa.",
    ingredients: ["Kaju Katli", "Badam Halwa", "Milk Sweets", "Cashew Nuts"],
    preparationNotes: "Made with 100% pure dairy and premium nuts for an unforgettable finish."
  },
  "WhatsApp Image 2026-04-21 at 10.45.00 PM (2).jpeg": {
    title: "Artisanal Breads & Curries",
    description: "Expertly crafted Naan, Parotta, and side dishes like Mushroom Pepper Gravy.",
    ingredients: ["Naan", "Parotta", "Mushroom Pepper Gravy", "Paneer Tikka"],
    preparationNotes: "Tandoors and griddles operated by expert craftsmen for that perfect texture."
  },
  "WhatsApp Image 2026-04-21 at 10.45.00 PM.jpeg": {
    title: "Cultural Celebration Menu",
    description: "Tailored dinner sets that respect and celebrate diverse cultural nuances with authentic recipes.",
    ingredients: ["Regional Spices", "Heritage Dishes", "Cultural Favorites"],
    preparationNotes: "Our team researches and implements specific regional requirements with absolute authenticity."
  },
  "WhatsApp Image 2026-04-21 at 10.45.01 PM.jpeg": {
    title: "Digital Menu Preview 2025",
    description: "A quick look at our most popular catering packages and trending innovations for the upcoming season.",
    ingredients: ["Future Menus", "Trending Dishes", "Seasonal Innovations"],
    preparationNotes: "Updated quarterly to include seasonal specialties and trending culinary innovations."
  },
  "menu-pdf-page-1.jpg": {
    title: "Heritage Catering Cover",
    description: "The official signature cover of Sri Ayyappa Catering Service, reflecting our 40-year culinary legacy.",
    ingredients: ["Legacy Catering", "Brand Excellence", "Heritage Recipes"],
    preparationNotes: "The face of our premium service, representing our commitment to quality and tradition since inception."
  },
  "menu-pdf-page-2.jpg": {
    title: "Standard Dinner Buffet - 17 Items",
    description: "A complete dinner spread featuring Veg Biryani, Triangle Chapathi, Channa Masala, and traditional South Indian staples.",
    ingredients: ["Veg Biryani", "Triangle Chapathi", "Channa Masala", "Bisibelebath", "Kanchipuram Idli"],
    preparationNotes: "A balanced menu featuring a variety of textures and flavors, perfect for formal dinner gatherings."
  },
  "menu-pdf-page-3.jpg": {
    title: "Executive Multi-Cuisine Dinner",
    description: "An elevated evening menu blending North Indian favorites like Paneer Tikka with heritage items like Elaneer Idli.",
    ingredients: ["Paneer Tikka", "Elaneer Idli", "Gobi Manchurian", "Paneer Butter Masala", "Parotta"],
    preparationNotes: "A sophisticated blend of regional cuisines designed for premium events and weddings."
  },
  "menu-pdf-page-4.jpg": {
    title: "Gourmet Party Selection",
    description: "An eclectic mix of fusion starters like Veg Prawn Fry and Cheese Balls, paired with traditional Kasi Halwa.",
    ingredients: ["Veg Prawn Fry", "Cheese Ball", "Kasi Halwa", "Gobi Manchurian", "Veg Noodles"],
    preparationNotes: "Designed for high-energy parties and celebrations where variety and innovation are key."
  },
  "menu-pdf-page-5.jpg": {
    title: "Premium Celebration Menu",
    description: "A high-end catering package featuring signature Paneer Tikka, Spring Rolls, and unique Elaneer Idli main courses.",
    ingredients: ["Paneer Tikka", "Spring Roll", "Elaneer Idli", "Veg Prawn 65", "Banana Leaf Meal"],
    preparationNotes: "Our signature collection for peak celebratory moments, focusing on premium ingredients and presentation."
  },
  "menu-pdf-page-6.jpg": {
    title: "Traditional Heritage Dinner",
    description: "Classic South Indian dinner favorites including Tomato Rasam, More Kuzhambu, and a variety of freshly made Tiffin varieties.",
    ingredients: ["Tomato Rasam", "More Kuzhambu", "Tiffin Varieties", "Heritage Grains"],
    preparationNotes: "Deeply rooted in traditional recipes, this menu offers a nostalgic and comforting evening meal."
  },
  "menu-pdf-page-7.jpg": {
    title: "Grand Festive Dinner",
    description: "A celebratory dinner menu featuring crunchy Cashew Pakoda, Spinach Vadai, and a wide array of celebratory sweets.",
    ingredients: ["Cashew Pakoda", "Spinach Vadai", "Spring Roll", "Heritage Sweets"],
    preparationNotes: "Focused on festive joy, this menu brings together the most beloved snacks and sweets of the season."
  },
  "menu-pdf-page-8.jpg": {
    title: "Event Showcase & Hospitality",
    description: "Capturing our dedication to service excellence across weddings, corporate events, and private gatherings.",
    ingredients: ["Professional Service", "Event Management", "Staff Excellence"],
    preparationNotes: "Beyond the food, our hospitality defines the Sri Ayyappa experience for every guest."
  }
};

const menuCards: MenuItem[] = menuCardImages.map((img, index) => {
  const details = menuDetails[img] || {};
  return {
    id: `menu-card-${index + 1}`,
    title: details.title || `Digital Menu Card #${index + 1}`,
    category: "Menu Cards",
    description: details.description || "A comprehensive look at our expert catering offerings and traditional recipes.",
    ingredients: details.ingredients || ["Customizable Packages", "Catering Excellence", "Authentic Recipes"],
    preparationNotes: details.preparationNotes || "Our menu cards are designed to showcase the breadth of our culinary expertise. Every item can be customized to suit your spiritual or secular celebration requirements.",
    image: `/menu/${img}`,
    price: "Explore"
  };
});

const menuData: MenuItem[] = [
  ...menuCards
];

export function MenuCatalog() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [activeTab, setActiveTab] = useState<string>("All");
  const [orderedItems, setOrderedItems] = useState<Set<string>>(new Set());

  const tabs = ["All", "Menu Cards"];

  const filteredData = activeTab === "All"
    ? menuData
    : menuData.filter(item => item.category === activeTab);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedItem]);

  const handleOrderCall = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.href = "tel:+919566010302";
  };

  return (
    <section className="py-12 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Categories Tab */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${activeTab === tab
                  ? "bg-primary text-[#111111] shadow-md scale-105"
                  : "bg-surface-container text-on-surface-variant hover:bg-primary/10"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence initial={false}>
            {filteredData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedItem(item)}
                className="cursor-pointer group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl transition-all duration-300 border border-outline-variant/10 flex flex-col"
              >
                <div className="aspect-[3/4] h-auto overflow-hidden relative bg-surface-container-low">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain p-3 group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm border border-[#111111]/20">
                    {item.price}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-label text-secondary uppercase tracking-widest block mb-2">{item.category}</span>
                    <h3 className="font-headline text-2xl text-primary font-bold mb-2 leading-tight">{item.title}</h3>
                    <p className="text-on-surface-variant font-light text-sm line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
                    <div className="text-primary font-bold text-sm flex items-center justify-between">
                      <span className="flex items-center gap-1 group-hover:text-secondary transition-colors" onClick={() => setSelectedItem(item)}>
                        Explore Details <span className="text-lg translate-x-0 group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                      </span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={handleOrderCall}
                      className="w-full py-3 rounded-xl font-bold text-sm bg-primary text-[#111111] hover:bg-primary/90 transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      Add to Order
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="absolute inset-0 bg-on-surface/60 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-5xl max-h-[90vh] bg-surface rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 border border-[#111111]/20"
              >
                {/* Image side */}
                <div className="md:w-5/12 h-[50vh] md:h-auto relative shrink-0 bg-[#f9f5f0]">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-contain object-top p-4"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/40 hidden md:block border-r border-outline-variant/20"></div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 md:hidden bg-surface/90 backdrop-blur-md p-2.5 rounded-full text-primary shadow-lg z-20 border border-[#111111]/20"
                  >
                    <X size={20} />
                  </button>
                  <div className="absolute bottom-4 left-4 bg-primary text-[#111111] px-5 py-2 rounded-full font-bold shadow-lg border border-[#111111]/10 text-xs tracking-wider z-20">
                    {selectedItem.price}
                  </div>
                </div>                {/* Content side */}
                <div className="md:w-7/12 p-6 sm:p-8 md:p-12 overflow-y-auto flex flex-col custom-scrollbar bg-surface relative">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="hidden md:flex absolute top-6 right-6 bg-surface-container hover:bg-surface-variant p-2 rounded-full text-primary transition-colors hover:rotate-90 duration-300 shadow-sm"
                  >
                    <X size={24} />
                  </button>
                  
                  <div className="mb-8">
                    <span className="text-xs font-label text-secondary uppercase tracking-[0.2em] block mb-2">{selectedItem.category}</span>
                    <h3 className="font-headline text-3xl md:text-5xl text-primary font-bold mb-5 leading-[1.1]">{selectedItem.title}</h3>
                    <p className="text-on-surface-variant font-light text-base md:text-xl italic leading-relaxed opacity-90 border-l-2 border-primary/20 pl-4">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div className="space-y-8 mt-auto pt-6 border-t border-outline-variant/30">
                    <div>
                      <div className="flex items-center gap-3 mb-4 text-primary">
                        <LeafyGreen size={20} />
                        <h4 className="font-headline text-lg md:text-xl font-bold">Key Ingredients</h4>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {selectedItem.ingredients.map(ing => (
                          <li key={ing} className="flex items-start gap-3 text-on-surface-variant font-light text-sm md:text-base">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary-container inline-block mt-2 shrink-0"></span>
                            <span className="leading-snug">{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4 text-primary">
                        <ChefHat size={20} />
                        <h4 className="font-headline text-lg md:text-xl font-bold">Preparation Notes</h4>
                      </div>
                      <p className="text-on-surface-variant font-light text-sm md:text-base leading-relaxed p-5 bg-surface-container-low rounded-2xl border border-secondary/10 shadow-sm">
                        {selectedItem.preparationNotes}
                      </p>
                    </div>

                    <div className="pt-8">
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href="tel:+919566010302"
                        className="flex items-center justify-center gap-3 w-full bg-primary text-[#111111] py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-primary/90 transition-all border-b-4 border-black/20"
                      >
                        <Phone size={22} className="fill-current" />
                        Book This Menu Now
                      </motion.a>
                      <p className="text-center text-on-surface-variant text-xs mt-4 opacity-70">
                        Clicking will open your phone dialer to call us directly.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
