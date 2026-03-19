import type {
  ClinicInfo,
  LocationItem,
  NavLink,
  ServiceItem,
  StatItem,
  TestimonialItem,
} from "./types";

export const CLINIC_INFO: ClinicInfo = {
  name: "Megadent Estetik Stomatoloji Klinika",
  doctorTitle: "PhD. Sahib Bilalzade",
  phones: ["0553111262", "0503111262", "(012)4800330"],
  instagram: "https://www.instagram.com/sbmegadent_klinika/",
  instagramHandle: "@sbmegadent_klinika",
  instagramFollowers: "49.2K",
  whatsappNumber: "994553111262",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Xidmətlər", href: "#services" },
  { label: "Haqqımızda", href: "#about" },
  { label: "Niyə Biz?", href: "#whyus" },
  { label: "Rəylər", href: "#testimonials" },
  { label: "Filiallar", href: "#locations" },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "surgery",
    iconName: "Scissors",
    title: "Cərrahiyyə",
    description:
      "Müasir cərrahiyyə metodları ilə diş çıxarılması, implant yerləşdirilməsi və ətraf toxumaların müalicəsi.",
  },
  {
    id: "orthodontics",
    iconName: "AlignCenter",
    title: "Ortodontiya",
    description:
      "Bracket sistemləri, şəffaf alignerlər və digər ortodontik aparatlarla dişlərin düzgün sıralanması.",
  },
  {
    id: "endodontics",
    iconName: "Zap",
    title: "Endodontiya",
    description:
      "Kanal müalicəsi ilə dişin qorunması. Ağrısız prosedurlar və uzunmüddətli nəticə.",
  },
  {
    id: "implants",
    iconName: "Anchor",
    title: "İmplantologiya",
    description:
      "Titanium implantlar ilə itirdiyiniz dişlərə təbii görünüş və funksionallıq qaytarılması.",
  },
  {
    id: "aesthetic",
    iconName: "Sparkles",
    title: "Estetik Stomatoloji",
    description:
      "Venerlər, kompozit restorasiyalar və tam gülüş dizaynı ilə mükəmməl estetik nəticələr.",
  },
  {
    id: "whitening",
    iconName: "Sun",
    title: "Ağardma",
    description:
      "Peşəkar ağardma prosedurları ilə dişlərinizi bir neçə ton ağ rəngə gətiririk.",
  },
];

export const STATS: readonly StatItem[] = [
  { id: "years", value: 10, suffix: "+", label: "İl Təcrübə" },
  { id: "patients", value: 5000, suffix: "+", label: "Məmnun Xəstə" },
  { id: "doctors", value: 8, suffix: "", label: "Mütəxəssis Həkim" },
];

export const LOCATIONS: readonly LocationItem[] = [
  {
    id: "xetai",
    district: "Xətai Rayonu",
    address: "Ağ Şəhər, 4-cü Park küç. 3",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.9!2d49.8671!3d40.3893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIzJzIxLjUiTiA0OcKwNTInMDEuNiJF!5e0!3m2!1saz!2saz!4v1234567890",
  },
  {
    id: "yasamal",
    district: "Yasamal Rayonu",
    address: "Z.Xəlilov küç. 153",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.5!2d49.8412!3d40.3802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDIyJzQ4LjciTiA0OcKwNTAnMjguMyJF!5e0!3m2!1saz!2saz!4v1234567890",
  },
];

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    id: "1",
    quote:
      "Megadent klinikası həqiqətən müstəsna xidmət göstərir. PhD. Sahib Bilalzade çox peşəkar və diqqətlidir. İmplant əməliyyatımdan sonra nəticə mükəmməldir!",
    name: "Aysel M.",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "Ortodontiya müalicəsim üçün Megadenti seçdim və heç peşman olmadım. Heyət çox mehriban, klinika təmiz və müasirdir. Tövsiyə edirəm!",
    name: "Rauf H.",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "Estetik stomatoloji xidmətindən çox razı qaldım. Gülüşüm tamam dəyişdi. Peşəkar yanaşma və diqqətli qayğı üçün çox sağ olun!",
    name: "Nigar S.",
    rating: 5,
  },
  {
    id: "4",
    quote:
      "Kanal müalicəsindən qorxurdum, amma Megadentdə ağrısız prosedur keçirdim. Həkimlər hər addımı izah etdi. Əla klinikadır!",
    name: "Elçin K.",
    rating: 5,
  },
];

export const WHY_US_FEATURES = [
  {
    id: "modern",
    iconName: "Microscope",
    title: "Müasir Avadanlıq",
    description: "Ən son texnologiya ilə təchiz edilmiş klinika.",
  },
  {
    id: "painless",
    iconName: "Heart",
    title: "Ağrısız Prosedurlar",
    description: "Komfortlu müalicə üçün müasir anesteziya metodları.",
  },
  {
    id: "expert",
    iconName: "Award",
    title: "Ekspert Komanda",
    description: "PhD. Sahib Bilalzade rəhbərliyində peşəkar həkimlər.",
  },
  {
    id: "guarantee",
    iconName: "ShieldCheck",
    title: "Keyfiyyət Zəmanəti",
    description: "Bütün müalicələr üçün keyfiyyət standartları.",
  },
] as const;
