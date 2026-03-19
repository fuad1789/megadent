"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, ChevronDown, Star } from "lucide-react";
import { CLINIC_INFO } from "@/lib/data";

export default function Hero() {
  const scrollToServices = () => {
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0d1626 0%, #1a2744 40%, #243660 70%, #1a2744 100%)",
        backgroundSize: "400% 400%",
        animation: "gradient-shift 8s ease infinite",
      }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle top-right */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
        {/* Circle bottom-left */}
        <div
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-8"
          style={{
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gold/30"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
        >
          <Star size={12} className="fill-gold" />
          <span>{CLINIC_INFO.instagramFollowers} Instagram İzləyici · Bakının Etibarlı Klinikası</span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Sağlam Dişlər,{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #c9a84c 0%, #e8c96a 50%, #c9a84c 100%)",
              }}
            >
              Gözəl Gülüş
            </span>
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-4"
        >
          {CLINIC_INFO.name}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-gold/80 text-base md:text-lg font-medium mb-10"
        >
          {CLINIC_INFO.doctorTitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-gold text-navy-dark px-8 py-4 rounded-full font-semibold text-base hover:bg-gold-light hover:scale-105 transition-all duration-300 shadow-xl shadow-gold/30 min-w-48"
          >
            <MessageCircle size={20} />
            WhatsApp ilə Yaz
          </a>
          <a
            href={`tel:${CLINIC_INFO.phones[0]}`}
            className="flex items-center gap-3 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-gold hover:text-gold hover:scale-105 transition-all duration-300 backdrop-blur-sm min-w-48"
          >
            <Phone size={20} />
            {CLINIC_INFO.phones[0]}
          </a>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={scrollToServices}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold transition-colors cursor-pointer"
          aria-label="Aşağı get"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={28} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
