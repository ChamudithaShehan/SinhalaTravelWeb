"use client";
import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import { packagesData } from "@/data/travelData";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const Packages: React.FC = () => {
  // Smooth scroll and auto-fill contact message
  const handleSelectPackage = (packageTitle: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      
      // Auto-populate the message field with the package selection
      const messageInput = document.getElementById("message") as HTMLTextAreaElement | null;
      if (messageInput) {
        messageInput.value = `ආයුබෝවන්, මට "${packageTitle}" සංචාරක පැකේජය පිළිබඳව වැඩිදුර තොරතුරු දැනගැනීමට සහ වෙන්කරවා ගැනීමට අවශ්‍යයි.`;
        // Trigger React Hook Form change event if necessary
        const event = new Event('input', { bubbles: true });
        messageInput.dispatchEvent(event);
      }
    }
  };

  return (
    <section id="packages" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-4 py-1.5 rounded-full inline-block"
          >
            සංචාරක පැකේජ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary mt-4 leading-tight"
          >
            ජනප්‍රිය සංචාරක පැකේජ
          </motion.h2>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-500 text-sm md:text-base mt-4 max-w-xl mx-auto"
          >
            ඔබේ පවුලේ සැමට ගැළපෙන පරිදි විශේෂයෙන් සැලසුම් කරන ලද වන්දනා සහ විනෝද සංචාර පැකේජ.
          </motion.p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packagesData.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col justify-between border-gray-100 hover:shadow-2xl relative">
                {/* Popular badge */}
                {pkg.isPopular && (
                  <span className="absolute top-4 right-4 z-10 bg-secondary text-primary font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                    ජනප්‍රියම
                  </span>
                )}

                {/* Package Image */}
                <div className="relative w-full h-[220px] sm:h-[240px] overflow-hidden group">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition-transform duration-750 group-hover:scale-105"
                    sizes="(max-w-md) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  {/* Location badge on image bottom */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/45 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-secondary" />
                    <span>{pkg.location}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Title & Duration */}
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <h3 className="text-xl font-bold text-primary tracking-wide leading-snug hover:text-secondary transition-colors">
                        {pkg.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 font-semibold">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span>{pkg.duration}</span>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2.5 mb-6">
                      {pkg.features.map((feat, fidx) => (
                        <div key={fidx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#0E4B3A] mt-0.5 flex-shrink-0" />
                          <span className="leading-tight">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-4 border-t border-gray-100 mt-auto">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        {pkg.originalPrice && (
                          <span className="text-xs text-gray-400 line-through block leading-none mb-1">
                            {pkg.originalPrice}
                          </span>
                        )}
                        <span className="text-2xl font-black text-[#0E4B3A]">
                          {pkg.price}
                        </span>
                      </div>
                      <span className="text-[10px] bg-primary/10 text-primary font-bold px-2.5 py-1 rounded-md">
                        සියලුම ගාස්තු ඇතුළත්ව
                      </span>
                    </div>

                    <Button
                      onClick={() => handleSelectPackage(pkg.title)}
                      className="w-full font-bold flex items-center justify-center gap-2 border-2 border-[#0e4a39] text-[#0e4a39] bg-transparent hover:bg-[#0e4a39] hover:text-white transition-colors"
                    >
                      <span>විස්තර බලන්න</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Packages;
