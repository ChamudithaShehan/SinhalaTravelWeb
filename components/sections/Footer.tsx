"use client";
import React from "react";
import { Phone, Mail, MapPin, ChevronRight, Heart } from "lucide-react";
import Image from "next/image";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "මුල් පිටුව", href: "#home" },
    { name: "අප ගැන", href: "#about" },
    { name: "සේවාවන්", href: "#services" },
    { name: "සංචාරක පැකේජ", href: "#packages" },
    { name: "ඡායාරූප", href: "#gallery" },
    { name: "නිතර අසන ප්‍රශ්න", href: "#faq" },
    { name: "සම්බන්ධ වන්න", href: "#contact" },
  ];

  const services = [
    { name: "බෞද්ධ වන්දනා චාරිකා", href: "#services" },
    { name: "ශ්‍රී පාද වන්දනා චාරිකා", href: "#services" },
    { name: "එක්දින සංචාර", href: "#services" },
    { name: "බහුදින සංචාර", href: "#services" },
    { name: "පවුල් සංචාර", href: "#services" },
    { name: "පාසල් සංචාර", href: "#services" },
    { name: "ආයතනික සංචාර", href: "#services" },
    { name: "විශේෂ සංචාරක පැකේජ", href: "#services" },
  ];

  return (
    <footer className="bg-[#0b3c2e] text-white border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative w-20 h-20 bg-white rounded-full p-1 shadow-md mb-2">
              <Image
                src="/logo.png"
                alt="සේතරණ ට්‍රැවල්ස් Logo"
                fill
                className="object-contain p-1"
                sizes="80px"
              />
            </div>
            <p className="mt-4 text-sm text-gray-300 leading-relaxed max-w-sm">
              සේතරණ ට්‍රැවල්ස් යනු ශ්‍රී ලංකාවේ පූජනීය අනුරාධපුර පුරවරයේ සිට ක්‍රියාත්මක වන, වගකීම් සහගත සහ ආරක්ෂිතම සංචාරක සේවාවයි. අපගේ ප්‍රධාන අරමුණ වනුයේ ඔබගේ ගමන සුවපහසු සහ අමතක නොවන අත්දැකීමක් බවට පත් කිරීමයි.
            </p>
            {/* Social icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com/profile.php?id=100086577527000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-secondary hover:text-primary transition-all duration-300 shadow-sm"
                aria-label="ෆේස්බුක් පිටුව"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@srysetharanatv4741"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] hover:text-white transition-all duration-300 shadow-sm"
                aria-label="යූටියුබ් නාලිකාව"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.519 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.482 20.455 12 20.455 12 20.455s7.519 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col">
            <h3 className="text-lg font-bold text-secondary tracking-wide border-b border-white/10 pb-2 mb-4">
              පිවිසුම්
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-secondary text-sm flex items-center gap-1 group transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-secondary/70 group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-lg font-bold text-secondary tracking-wide border-b border-white/10 pb-2 mb-4">
              සේවාවන්
            </h3>
            <ul className="space-y-2">
              {services.map((svc, idx) => (
                <li key={idx}>
                  <a
                    href={svc.href}
                    className="text-gray-300 hover:text-secondary text-sm flex items-center gap-1 group transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-secondary/70 group-hover:translate-x-0.5 transition-transform" />
                    <span>{svc.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info (3 cols) */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-lg font-bold text-secondary tracking-wide border-b border-white/10 pb-2 mb-4">
              සම්බන්ධතා
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">
                  අනුරාධපුරය, ශ්‍රී ලංකාව.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <a href="tel:0774222970" className="text-sm text-gray-300 hover:text-secondary transition-colors">
                  077 422 2970
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <a href="mailto:srysetharana@gmail.com" className="text-sm text-gray-300 hover:text-secondary transition-colors">
                  srysetharana@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {currentYear} සේතරණ ට්‍රැවල්ස්. සියලුම හිමිකම් ඇවිරිණි.
          </p>
          <div className="flex flex-col items-center sm:items-end gap-1.5 mt-4 sm:mt-0">
            {/* <p className="flex items-center gap-1 justify-center">
              ශ්‍රී ලංකාවේ ආදරයෙන් සාදන ලදී
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
            </p> */}
            <p className="font-medium tracking-wide">
              Development by Brain<span className="text-yellow-400 font-bold">t</span>isa
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
