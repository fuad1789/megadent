"use client";

import { motion } from "framer-motion";
import { Smile, Building2, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const galleryItems = [
  { id: 1, icon: Smile, label: "Gülüş Dizaynı", color: "from-navy to-navy-light", size: "tall" },
  { id: 2, icon: Building2, label: "Klinika Interyeri", color: "from-navy-dark to-navy", size: "normal" },
  { id: 3, icon: Star, label: "Estetik Nəticə", color: "from-navy-light to-gold-dark", size: "normal" },
  { id: 4, icon: Smile, label: "Ortodontiya", color: "from-navy to-navy-dark", size: "normal" },
  { id: 5, icon: Building2, label: "Müasir Avadanlıq", color: "from-gold-dark to-navy", size: "tall" },
  { id: 6, icon: Star, label: "İmplant Nəticəsi", color: "from-navy-dark to-navy-light", size: "normal" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading
            eyebrow="Qalereya"
            title="Klinikamızdan Görüntülər"
            subtitle="Müasir avadanlığımız, rahat interyerimiz və xəstələrimizin nəticələri."
          />
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                  item.size === "tall" ? "row-span-2" : ""
                }`}
                style={{ aspectRatio: item.size === "tall" ? "auto" : "4/3" }}
              >
                <div
                  className={`w-full h-full min-h-40 bg-gradient-to-br ${item.color} flex flex-col items-center justify-center`}
                  style={{ minHeight: item.size === "tall" ? "320px" : "160px" }}
                >
                  <Icon size={40} className="text-white/40 group-hover:text-gold/70 transition-colors duration-300" />
                  <span className="text-white/60 text-xs mt-2 font-medium">{item.label}</span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-all duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="bg-navy/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                    {item.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-navy/40 text-sm mt-8"
        >
          Daha çox foto üçün{" "}
          <a
            href="https://www.instagram.com/sbmegadent_klinika/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-light underline transition-colors"
          >
            Instagram səhifəmizə
          </a>{" "}
          baxın
        </motion.p>
      </div>
    </section>
  );
}
