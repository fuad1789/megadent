"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { CLINIC_INFO } from "@/lib/data";

const credentials = [
  "Tibb Elmləri Doktoru (PhD)",
  "10+ il klinik təcrübə",
  "Beynəlxalq stomatoloji konfranslarda iştirak",
  "Estetik stomatoloji üzrə mütəxəssis",
  "İmplantologiya sertifikatı",
  "Ortodontiya üzrə ixtisaslaşma",
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Doctor photo */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-navy/15">
              <div className="relative w-full" style={{ height: "clamp(480px, 80vh, 740px)" }}>
                <Image
                  src="/Sahib Bilalzadə.jpg"
                  alt={CLINIC_INFO.doctorTitle}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-navy/80 to-transparent flex flex-col justify-end px-6 pb-5">
                  <p className="text-gold font-bold text-lg leading-tight">{CLINIC_INFO.doctorTitle}</p>
                  <p className="text-white/70 text-sm">Baş Həkim</p>
                </div>
              </div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 inset-0 rounded-3xl border-2 border-gold/30 z-0" />

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-6 z-20 bg-white rounded-2xl shadow-xl shadow-navy/15 p-5"
            >
              <div className="text-4xl font-bold text-gold">10+</div>
              <div className="text-navy text-xs font-semibold mt-1 uppercase tracking-wide">
                İl Təcrübə
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <SectionHeading
              eyebrow="Haqqımızda"
              title="Megadent Klinikası"
              subtitle="Estetik stomatoloji sahəsində aparıcı klinika kimi tanınan Megadent, PhD. Sahib Bilalzade rəhbərliyi altında yüksək keyfiyyətli xidmət göstərir."
              centered={false}
            />

            <div className="mt-8 space-y-4">
              {credentials.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                  <span className="text-navy/80 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 p-6 bg-navy rounded-2xl border-l-4 border-gold"
            >
              <p className="text-white/80 text-sm leading-relaxed italic">
                &ldquo;Hər bir xəstəyə fərdi yanaşma ilə ən yüksək keyfiyyətli müalicəni
                təmin etmək məqsədimizdir. Sağlam gülüşünüz bizim uğurumuzdan danışır.&rdquo;
              </p>
              <p className="text-gold font-semibold text-sm mt-3">{CLINIC_INFO.doctorTitle}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
