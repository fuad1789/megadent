"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CLINIC_INFO, LOCATIONS } from "@/lib/data";

export default function Locations() {
  return (
    <section id="locations" className="py-24 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <SectionHeading
            eyebrow="Filiallarımız"
            title="Sizi İki Filialda Gözləyirik"
            subtitle="Bakının iki fərqli rayonunda rahat yerləşən filiallarımız sizin xidmətinizdədir."
          />
        </motion.div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {LOCATIONS.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-gold/20 transition-all duration-300 group"
            >
              {/* Map iframe */}
              <div className="relative h-56 bg-navy/10 overflow-hidden">
                <iframe
                  src={loc.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${loc.district} xəritəsi`}
                  className="grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Gold top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-navy font-bold text-xl mb-4 flex items-center gap-2">
                  <MapPin size={20} className="text-gold flex-shrink-0" />
                  {loc.district}
                </h3>
                <p className="text-navy/70 text-sm mb-5 pl-7">{loc.address}</p>

                <div className="space-y-3 pl-1">
                  {CLINIC_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                      className="flex items-center gap-3 text-navy/70 hover:text-gold transition-colors text-sm group/phone"
                    >
                      <Phone
                        size={15}
                        className="text-gold/70 group-hover/phone:text-gold flex-shrink-0"
                      />
                      {phone}
                    </a>
                  ))}
                  <div className="flex items-center gap-3 text-navy/50 text-sm pt-1">
                    <Clock size={15} className="text-gold/50 flex-shrink-0" />
                    Həftəiçi: 09:00 – 20:00 · Şənbə: 09:00 – 17:00
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(loc.address + ", Bakı")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-gold text-sm font-semibold hover:text-gold-light transition-colors"
                >
                  <MapPin size={14} />
                  Xəritədə Göstər
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
