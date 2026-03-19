import Image from "next/image";
import { MapPin, Phone, Instagram } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS, LOCATIONS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/logo.jpg"
              alt="Megadent"
              width={150}
              height={45}
              className="h-18 w-auto object-contain rounded-xl mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Bakıda peşəkar estetik stomatoloji klinika. PhD. Sahib Bilalzade rəhbərliyi
              altında yüksək keyfiyyətli xidmət.
            </p>
            <a
              href={CLINIC_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm"
            >
              <Instagram size={16} />
              {CLINIC_INFO.instagramHandle}
              <span className="text-white/40 text-xs">({CLINIC_INFO.instagramFollowers})</span>
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">
              Naviqasiya
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">
              Filiallar
            </h3>
            <div className="space-y-5">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="flex gap-3">
                  <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white text-sm font-medium">{loc.district}</p>
                    <p className="text-white/60 text-sm">{loc.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">
              Əlaqə
            </h3>
            <div className="space-y-3">
              {CLINIC_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-3 text-white/60 hover:text-gold transition-colors text-sm"
                >
                  <Phone size={15} className="text-gold flex-shrink-0" />
                  {phone}
                </a>
              ))}
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 bg-gold/10 border border-gold/30 text-gold hover:bg-gold hover:text-navy-dark px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
              >
                WhatsApp ilə Əlaqə
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Megadent Estetik Stomatoloji Klinika. Bütün hüquqlar
            qorunur.
          </p>
          <p className="text-white/40 text-sm">{CLINIC_INFO.doctorTitle}</p>
        </div>
      </div>
    </footer>
  );
}
