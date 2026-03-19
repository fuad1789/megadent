export interface ServiceItem {
  readonly id: string;
  readonly iconName: string;
  readonly title: string;
  readonly description: string;
}

export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly rating: number;
}

export interface StatItem {
  readonly id: string;
  readonly value: number;
  readonly suffix: string;
  readonly label: string;
}

export interface LocationItem {
  readonly id: string;
  readonly district: string;
  readonly address: string;
  readonly mapEmbedUrl: string;
}

export interface ClinicInfo {
  readonly name: string;
  readonly doctorTitle: string;
  readonly phones: readonly string[];
  readonly instagram: string;
  readonly instagramHandle: string;
  readonly instagramFollowers: string;
  readonly whatsappNumber: string;
}

export interface NavLink {
  readonly label: string;
  readonly href: string;
}
