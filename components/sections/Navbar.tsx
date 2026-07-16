"use client";
import React, { useState } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollThreshold } from "@/hooks/useScrollThreshold";
import { Button } from "@/components/ui/Button";
import Image from "next/image";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = useScrollThreshold(50);

  const menuItems = [
    { name: "මුල් පිටුව", href: "#home" },
    { name: "අප ගැන", href: "#about" },
    { name: "සේවාවන්", href: "#services" },
    { name: "සංචාරක පැකේජ", href: "#packages" },
    { name: "ඡායාරූප", href: "#gallery" },
    { name: "අදහස්", href: "#testimonials" },
    { name: "නිතර අසන ප්‍රශ්න", href: "#faq" },
    { name: "සම්බන්ධ වන්න", href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-primary/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
            : "bg-gradient-to-b from-black/60 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#home" className="flex items-center gap-2 group">
                <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-full p-1 shadow-md transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/logo.png"
                    alt="සේතරණ ට්‍රැවල්ස් Logo"
                    fill
                    className="object-contain p-1"
                    sizes="80px"
                    priority
                  />
                </div>
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white/95 hover:text-secondary text-sm xl:text-base font-medium tracking-wide transition-colors duration-200 relative group py-2"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <a href="tel:0774222970">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-2 text-primary font-bold shadow-md hover:bg-white hover:text-primary transition-all duration-300"
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  077 422 2970
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-secondary p-2 transition-colors focus:outline-none cursor-pointer"
                aria-label="මෙනුව විවෘත කරන්න"
              >
                {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] bg-primary/98 z-30 lg:hidden flex flex-col justify-between p-6 border-t border-white/10"
          >
            <div className="flex flex-col gap-5 pt-8">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-lg font-semibold hover:text-secondary tracking-wide border-b border-white/5 pb-2 transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            <div className="mb-12 flex flex-col gap-4">
              <a href="tel:0774222970" className="w-full">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full flex items-center justify-center gap-3 font-bold"
                >
                  <PhoneCall className="w-5 h-5" />
                  දැන්ම අමතන්න
                </Button>
              </a>
              <div className="text-center text-white/50 text-sm">
                srysetharana@gmail.com | අනුරාධපුර
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
