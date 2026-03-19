"use client";

import { motion } from "framer-motion";
import { Microscope, Heart, Award, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS, WHY_US_FEATURES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Microscope,
  Heart,
  Award,
  ShieldCheck,
};

export default function WhyUs() {
  return (
    <section
      id="whyus"
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a2744 0%, #111b33 50%, #1a2744 100%)",
      }}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-full opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #c9a84c 0%, transparent 50%), radial-gradient(circle at 80% 50%, #c9a84c 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading
            eyebrow="Niyə Biz?"
            title="Megadenti Seçmək Üçün Səbəblər"
            subtitle="Xəstələrimizin sağlamlığı və məmnuniyyəti hər zaman birinci yerdədir."
            light
          />
        </motion.div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="text-center">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  light
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-24 h-px bg-gold/30 mx-auto mb-16" />

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.iconName] ?? Award;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center p-6 rounded-2xl border border-white/10 hover:border-gold/40 hover:bg-white/5 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/10 group-hover:bg-gold/20 transition-colors mb-5 mx-auto">
                  <Icon size={28} className="text-gold" />
                </div>
                <h3 className="text-white font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
