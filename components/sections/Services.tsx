"use client";

import { motion } from "framer-motion";
import {
  Scissors,
  AlignCenter,
  Zap,
  Anchor,
  Sparkles,
  Sun,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Scissors,
  AlignCenter,
  Zap,
  Anchor,
  Sparkles,
  Sun,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading
            eyebrow="Xidmətlərimiz"
            title="Sizə Nə Təklif Edirik"
            subtitle="Müasir avadanlıq və peşəkar komanda ilə geniş stomatoloji xidmət çeşidi."
          />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.iconName] ?? Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300 cursor-default"
              >
                {/* Gold accent line */}
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy/5 group-hover:bg-gold/10 transition-colors duration-300 mb-6">
                  <Icon
                    size={24}
                    className="text-navy group-hover:text-gold transition-colors duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-navy/60 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
