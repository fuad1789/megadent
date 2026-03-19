"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Calendar } from "lucide-react";
import { CLINIC_INFO } from "@/lib/data";

export default function AppointmentCTA() {
  return (
    <section
      id="appointment"
      className="py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #111b33 0%, #1a2744 50%, #243660 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{
            background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 border border-gold/30 mb-8">
            <Calendar size={36} className="text-gold" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Görüş{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #c9a84c 0%, #e8c96a 50%, #c9a84c 100%)",
              }}
            >
              Ayırın
            </span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-xl mx-auto">
            Sağlam gülüşünüz üçün ilk addımı atın. Bizimlə əlaqə saxlayın, rahatlıqla görüş ayırın.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-gold text-navy-dark px-8 py-4 rounded-full font-bold text-base hover:bg-gold-light hover:scale-105 transition-all duration-300 shadow-2xl shadow-gold/30 min-w-52"
            style={{ animation: "pulse-gold 2.5s ease-in-out infinite" }}
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>

          {/* Phone 1 */}
          <a
            href={`tel:${CLINIC_INFO.phones[0]}`}
            className="flex items-center gap-3 border-2 border-white/20 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-gold hover:text-gold hover:scale-105 transition-all duration-300 min-w-52"
          >
            <Phone size={20} />
            {CLINIC_INFO.phones[0]}
          </a>

          {/* Phone 2 */}
          <a
            href={`tel:${CLINIC_INFO.phones[1]}`}
            className="flex items-center gap-3 border-2 border-white/20 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-gold hover:text-gold hover:scale-105 transition-all duration-300 min-w-52"
          >
            <Phone size={20} />
            {CLINIC_INFO.phones[1]}
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-white/30 text-sm mt-10"
        >
          İş saatları: Həftəiçi 09:00–20:00 · Şənbə 09:00–17:00
        </motion.p>
      </div>
    </section>
  );
}
