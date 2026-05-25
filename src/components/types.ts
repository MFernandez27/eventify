export type EventType =
  | "Cumpleaños Infantil"
  | "Cumpleaños Adulto"
  | "Baby Shower"
  | "Bautismo"
  | "Comunión"
  | "Casamiento Íntimo"
  | "Cena Temática"
  | "Evento Corporativo"
  | "Aniversario"
  | "Despedida"
  | "Fiesta Sorpresa";

export type EventLocation =
  | "Casa o Depto"
  | "Jardín o Quinta"
  | "Salón de Eventos"
  | "Terraza"
  | "Club"
  | "Restaurante"
  | "Instalación de la Empresa";

export type BudgetTier = "Bajo" | "Medio" | "Alto" | "Premium";

export type EventStyle =
  | "Elegante"
  | "Moderno"
  | "Minimalista"
  | "Divertido"
  | "Temático"
  | "Glam"
  | "Natural"
  | "Vintage";

export type EventTheme =
  | "Flores Silvestres Boho"
  | "Fútbol Retro & Moderno"
  | "Harry Potter Magic"
  | "Tropical Sunset"
  | "Spa Day Premium"
  | "Pool Party Boho"
  | "Nordic Picnic"
  | "Golden Flowers"
  | "Casino Night Royale"
  | "Winter White Party"
  | "Classic Disney Vintage"
  | "Selva Chic"
  | "Música / Fan Fest (Taylor)"
  | "Neon Minimalist Glow"
  | "Arg de Selección (Campeones)"
  | "Temática Personalizada";

export interface EventConfigInput {
  eventType: EventType;
  hostName: string;
  hostAge: string;
  guestsCount: number;
  location: EventLocation;
  eventZone?: string; // New field for real-time local supplier lookup
  budgetTier: BudgetTier;
  style: EventStyle;
  theme: string;
  customThemeName?: string;
  colors: string[]; // hex or color names
  dietaryRestrictions: string;
  includeActivities: boolean;
  activitiesNote?: string;
  
  // Custom Tableware (Vajilla) options
  vajillaEnabled?: boolean;
  vajillaName?: string;
  vajillaAge?: string;
  vajillaColor?: string;
  vajillaTextColor?: string;
  vajillaStyle?: string;
  vajillaUploadedImg?: string | null;
  vajillaWithCups?: boolean;
  
  // Custom Tableware placement and cropping options
  vajillaImgScale?: number;
  vajillaImgX?: number;
  vajillaImgY?: number;
  vajillaImgRotate?: number;

  // Custom cake parameters (integrated in food)
  includeCake?: boolean;
  cakeTiers?: number;
  cakeFrostingColor?: string;

  // Sweet Table / Mesa Dulce options
  selectedSweetTableItems?: string[];

  // Autocomplete Gastronomy
  foodType?: string;
  selectedFoodItems?: string[];

  // Decoration selections
  decorElements?: string[];
  ambientType?: "jardin" | "living" | "terraza" | "salon" | "mesa";
  tableclothStyle?: "liso" | "plisado" | "rustico" | "camino";
  density?: "básico" | "intermedio" | "premium";
  showBalloons?: boolean;
  showLights?: boolean;
  showFlowers?: boolean;
  eventDate?: string;
  cateringOptionIdx?: number;
  cakeOptionIdx?: number;
  sweetOptionIdx?: number;
  vajillaOptionIdx?: number;
  decorOptionIdx?: number;
  activitiesOptionIdx?: number;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  zone: string;
  priceLevel: "$" | "$$" | "$$$";
  stars: number;
  reviewsCount: number;
  description: string;
  images: string[];
  contactPhone: string;
  supportedAges?: string;
  services: string[];
}

export interface Package {
  id: string;
  name: string;
  tagline: string;
  priceRange: string;
  features: string[];
  recommendedFor: string;
  isPopular?: boolean;
}

export interface InvitationCard {
  title: string;
  hostName: string;
  date: string;
  time: string;
  address: string;
  theme: string;
  colors: string[];
  photoUrl?: string;
  showRsvpQr?: boolean;
}

export interface RsvpResponse {
  id: string;
  name: string;
  isAttending: boolean | null;
  dietaryNotes: string;
  adultsCount: number;
  kidsCount: number;
  needsSpaceForCar?: boolean;
  timestamp: string;
}

export interface BudgetBreakdown {
  comida: number;
  decoracion: number;
  vajilla: number;
  animacion: number;
  otros: number;
  total: number;
}
