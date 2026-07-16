"use client";
import React, { useState, useEffect } from "react";
import { Phone, MessageSquare, ArrowUp } from "lucide-react";
import { motion as fm, AnimatePresence as Ap } from "framer-motion";

export const FloatingButtons: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <fm.a
        href="https://wa.me/94774222970"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl cursor-pointer group relative"
        aria-label="WhatsApp හරහා සම්බන්ධ වන්න"
      >
        <svg
          className="w-6 h-6 md:w-7 md:h-7 fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.115-2.905-6.99C16.558 1.805 14.09 .773 11.457.773c-5.446 0-9.882 4.417-9.885 9.865-.001 1.83.499 3.618 1.447 5.185l-.973 3.553 3.641-.955zm13.107-7.235c-.32-.16-1.886-.93-2.18-.1.036-.296-.247-.468-.344-.693l-.865-.43c-.296-.148-.543-.075-.74.195l-.46.58c-.198.246-.395.27-.714.11-2.92-1.459-4.78-4.419-4.78-4.419 0 0 .864-1.025.864-1.025.297-.37.198-.714.099-.914-.1-.198-.887-2.138-1.218-2.932-.323-.775-.689-.667-.93-.68l-.68-.008c-.246 0-.642.09-.977.46-.34.368-1.298 1.272-1.298 3.102 0 1.83 1.33 3.597 1.517 3.847.187.25 2.617 3.996 6.34 5.61 3.72 1.613 3.72 1.077 4.38 1.01.66-.067 2.18-.89 2.486-1.753.307-.863.307-1.603.215-1.752-.092-.149-.371-.247-.69-.408z" />
        </svg>
        <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-[#25D366] text-white text-xs font-semibold px-3 py-1.5 rounded-md whitespace-nowrap shadow-md">
          WhatsApp පණිවිඩයක් එවන්න
        </span>
      </fm.a>

      {/* Call Button */}
      <fm.a
        href="tel:0774222970"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 md:w-14 md:h-14 bg-[#0E4B3A] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl cursor-pointer group relative"
        aria-label="දුරකථනයෙන් සම්බන්ධ වන්න"
      >
        <Phone className="w-6 h-6 md:w-7 md:h-7" />
        <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-[#0E4B3A] text-white text-xs font-semibold px-3 py-1.5 rounded-md whitespace-nowrap shadow-md">
          දැන්ම අමතන්න (0774222970)
        </span>
      </fm.a>

      {/* Facebook Messenger Button */}
      <fm.a
        href="https://facebook.com/profile.php?id=100086577527000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 md:w-14 md:h-14 bg-[#0084FF] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl cursor-pointer group relative"
        aria-label="Messenger හරහා සම්බන්ධ වන්න"
      >
        <MessageSquare className="w-6 h-6 md:w-7 md:h-7" />
        <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-[#0084FF] text-white text-xs font-semibold px-3 py-1.5 rounded-md whitespace-nowrap shadow-md">
          Messenger හරහා අමතන්න
        </span>
      </fm.a>

      {/* Scroll to Top */}
      <Ap>
        {isVisible && (
          <fm.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="w-12 h-12 md:w-14 md:h-14 bg-secondary text-primary rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl cursor-pointer group relative border border-secondary"
            aria-label="ඉහළට යන්න"
          >
            <ArrowUp className="w-6 h-6 md:w-7 md:h-7" />
            <span className="absolute right-14 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-secondary text-primary text-xs font-semibold px-3 py-1.5 rounded-md whitespace-nowrap shadow-md">
              ඉහළට යන්න
            </span>
          </fm.button>
        )}
      </Ap>
    </div>
  );
};
export default FloatingButtons;
