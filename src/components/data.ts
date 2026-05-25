import { Supplier, Package, EventConfigInput } from "./types";

export const BRAND_COLORS = [
  { name: "Blanco Cálido", hex: "#FAF7F2", textColor: "text-brand-brown" },
  { name: "Beige Arena", hex: "#E8DCCB", textColor: "text-brand-brown" },
  { name: "Nude Rosado", hex: "#D8B7A3", textColor: "text-white" },
  { name: "Terracota Suave", hex: "#B9826B", textColor: "text-white" },
  { name: "Marrón Elegante", hex: "#5A4638", textColor: "text-white" },
  { name: "Dorado Apagado", hex: "#C8A86B", textColor: "text-white" },
  { name: "Gris Sólido", hex: "#7A746E", textColor: "text-white" },
  { name: "Rosa Pastel", hex: "#FBCFE8", textColor: "text-brand-brown" },
  { name: "Celeste Cielo", hex: "#92C1E9", textColor: "text-brand-brown" },
  { name: "Verde Menta", hex: "#A7F3D0", textColor: "text-brand-brown" },
  { name: "Lila Suave", hex: "#E9D5FF", textColor: "text-brand-brown" },
  { name: "Amarillo Pastel", hex: "#FEF08A", textColor: "text-brand-brown" },
  { name: "Salmón Dulce", hex: "#FDA4AF", textColor: "text-brand-brown" },
  { name: "Azul Profundo", hex: "#1E3A8A", textColor: "text-white" },
  { name: "Verde Bosque", hex: "#065F46", textColor: "text-white" },
  { name: "Lila Eléctrico", hex: "#8B5CF6", textColor: "text-white" }
];

export const THEMES_INFO = [
  {
    value: "Flores Silvestres Boho",
    label: "Flores Silvestres Boho",
    colors: ["#D8B7A3", "#C8A86B", "#FAF7F2"],
    decorPreset: "Mesa principal con floreros de cerámica artesanal, mantelería de lino noble lavado, espigas de trigo seco y flores silvestres de estación.",
    comidaPreset: "Macarons de lavanda, cookies rústicas con pétalos comestibles de caléndulas prensados, tartas de frutos del bosque frescos y cupcakes de vainilla orgánica.",
    vajillaPreset: "Platos de loza rústica en tonos arena, cubiertos con acabado bronce mate y servilletas de gasa de algodón de autor."
  },
  {
    value: "Fútbol Retro & Moderno",
    label: "Fútbol Retro & Moderno",
    colors: ["#5A4638", "#E8DCCB", "#FAF7F2"],
    decorPreset: "Guirnaldas de laurel estructuradas, pelotas de cuero vintage cosidas a mano sobre soportes de madera, banderas beige y marrón.",
    comidaPreset: "Mini burgers gourmet, picada artesanal, sándwiches de pernil desmechado y cake de chocolate oscuro simulando pases tácticos.",
    vajillaPreset: "Vasos kraft de lona reciclada con detalles en marrón mate y mantas individuales rústicas estilo lino."
  },
  {
    value: "Harry Potter Magic",
    label: "Harry Potter Magic",
    colors: ["#5A4638", "#C8A86B", "#B9826B"],
    decorPreset: "Candelabros flotantes LED, libros antiguos de cuero apilados, banderas de lino bordadas y botellas de pócimas con luces cálidas.",
    comidaPreset: "Cupcakes de cerveza de chocolate, ranas de cacao premium, mini empanaditas de calabaza asada y picadas temáticas.",
    vajillaPreset: "Platos de cartón encerado con motivos de constelaciones doradas y servilletas de tela rústica terracota."
  },
  {
    value: "Tropical Sunset",
    label: "Tropical Sunset",
    colors: ["#B9826B", "#D8B7A3", "#E8DCCB"],
    decorPreset: "Hojas de palma secas color arena, antorchas de luz cálida, manteles de gasa de algodón y detalles en bambú natural pulido.",
    comidaPreset: "Brochetas de frutas finas con almíbar, mini tacos de salmón, ceviche clásico, jugos naturales y donas glaseadas frutales.",
    vajillaPreset: "Platos circulares de fibra de coco reciclada y sorbetes de bambú con filigrana dorada apagada."
  },
  {
    value: "Spa Day Premium",
    label: "Spa Day Premium",
    colors: ["#FAF7F2", "#E8DCCB", "#D8B7A3"],
    decorPreset: "Piedras de río pulidas, toallas de algodón blanco enrolladas, velas aromáticas de soja, ramitas de eucalipto fresco y lavanda.",
    comidaPreset: "Infusiones frías de pepino y menta, bocados de yogur helado con frutos rojos, sándwiches finos de rúcula y hummus de remolacha.",
    vajillaPreset: "Vasos de vidrio ecológico reutilizable y platitos de bambú satinados."
  },
  {
    value: "Pool Party Boho",
    label: "Pool Party Boho",
    colors: ["#FAF7F2", "#E8DCCB", "#B9826B"],
    decorPreset: "Sombrillas de flecos de macramé, camastros con almohadones nude, canastros de mimbre y globos orgánicos en tonos terracota y arena.",
    comidaPreset: "Pinchos mediterráneos con queso premium, ensaladas refrescantes en frascos individuales, helados artesanales en copas ecológicas.",
    vajillaPreset: "Platos descartables texturados mate de bajo impacto ecológico con relieves florales sutiles."
  },
  {
    value: "Nordic Picnic",
    label: "Nordic Picnic",
    colors: ["#FAF7F2", "#E8DCCB", "#7A746E"],
    decorPreset: "Piso de madera baja, mantas tejidas pesadas gris cálido, almohadones beige arena, guirnaldas microled y arreglos silvestres de espiga.",
    comidaPreset: "Tablas de quesos curados y frutos secos, focaccia de masa madre con romero, frutos del bosque frescos y tartaletas saladas.",
    vajillaPreset: "Vajilla de cartón kraft pesado kraft con sutiles grabados lineales blancos de estilo escandinavo."
  },
  {
    value: "Golden Flowers",
    label: "Golden Flowers",
    colors: ["#FAF7F2", "#C8A86B", "#D8B7A3"],
    decorPreset: "Centros de mesa altos con rosas de jardín nude y follaje dorado seco, vajillería decorativa de loza antigua e iluminación de guirnaldas led.",
    comidaPreset: "Mini tarta tatin, profiteroles con crema pastelera, tartaletas de higo y queso de cabra, espumante con pétalos orgánicos.",
    vajillaPreset: "Platos circulares con sutil corona de flores doradas prensadas y servilletas de hilo bordadas con detalles minimalistas."
  },
  {
    value: "Casino Night Royale",
    label: "Casino Night Royale",
    colors: ["#5A4638", "#7A746E", "#C8A86B"],
    decorPreset: "Fieltro de mesa en tonos tabaco o gris oscuro, cartas de diseño minimalista con bordes dorados, fichas metalizadas de alta densidad.",
    comidaPreset: "Canapés finos de champiñones, trufas de chocolate negro, mini brochetas de filet mignon y coctelería clásica premium.",
    vajillaPreset: "Vajilla geométrica negra satinada con rebordes dorados elegantes de alta densidad."
  },
  {
    value: "Winter White Party",
    label: "Winter White Party",
    colors: ["#FAF7F2", "#E8DCCB", "#7A746E"],
    decorPreset: "Ramas blancas secas de abedul pulido con luces led frías y cálidas suspendidas, nieve artificial texturizada, textiles de lana pura boucle.",
    comidaPreset: "Sopa miniatura de calabaza trufada, merenguitos nevados, fondue de chocolate blanco con fresas y galettes crujientes.",
    vajillaPreset: "Platos poligonales color hueso con toques de brillo plata mate y servilletas de lino de invierno."
  },
  {
    value: "Temática Personalizada",
    label: "Diseño Personalizado Libre",
    colors: ["#FAF7F2", "#E8DCCB", "#B9826B"],
    decorPreset: "Diseño curado conceptualmente según tus preferencias. Armonía visual con una selección especial de objetos de autor, telas naturales e iluminación focalizada.",
    comidaPreset: "Sección de catering de vanguardia adaptable, opciones interactivas diseñadas por un chef gourmet especializado.",
    vajillaPreset: "Mockups especiales e impresiones 3D personalizadas biodisponibles con la silueta de tu celebración."
  }
];

export const SUPPLIERS: Supplier[] = [
  {
    id: "sup-01",
    name: "Aura Ambientaciones",
    category: "Decoradores",
    zone: "Zona Norte / CABA",
    priceLevel: "$$",
    stars: 4.9,
    reviewsCount: 134,
    description: "Diseño integral de espacios con estética boho, moderna y minimalista. Especialistas en globos orgánicos premium y arcos florales de autor.",
    images: ["https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567890",
    services: ["Arcos orgánicos", "Backdrops de lino", "Iluminación de guirnaldas", "Centros de mesa botánicos", "Mesa principal de autor"]
  },
  {
    id: "sup-02",
    name: "Catering Ambrosía",
    category: "Catering",
    zone: "CABA / Zona Sur",
    priceLevel: "$$$",
    stars: 5.0,
    reviewsCount: 88,
    description: "Finger food de alta gama, picadas gourmet organizadas por color y opciones exclusivas adaptadas a intolerancias alimentarias. Estética impecable.",
    images: ["https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567891",
    services: ["Mini sliders", "Blinis de salmón", "Estaciones mediterráneas", "Bocados veganos", "Opción Sin TACC certificada"]
  },
  {
    id: "sup-03",
    name: "Menta & Rosas Floristería",
    category: "Floristas",
    zone: "Tigre / Pilar / Escobar",
    priceLevel: "$$",
    stars: 4.8,
    reviewsCount: 62,
    description: "Centros de mesa únicos elaborados con flores de estación naturales, arreglos colgantes suspendidos y decoración de mesas dulces con pétalos orgánicos.",
    images: ["https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567892",
    services: ["Centros de mesa bajos", "Flores preservadas", "Bouquets de bienvenida", "Decoración de vajilla con flores"]
  },
  {
    id: "sup-04",
    name: "La Dulce Galería",
    category: "Pastelerías",
    zone: "Zona Oeste / CABA",
    priceLevel: "$$",
    stars: 4.9,
    reviewsCount: 195,
    description: "Pastelería fina y artística de autor. Cookies talladas, macarons pintados con oro comestible y tortas decoradas con técnicas minimalistas texturizadas.",
    images: ["https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567893",
    services: ["Cookies pintadas a mano", "Profitroles finos", "Torta de buttercream de autor", "Macarons personalizados", "Cupcakes florales"]
  },
  {
    id: "sup-05",
    name: "Hadas del Bosque Co.",
    category: "Animadores",
    zone: "GBA / CABA",
    priceLevel: "$$",
    stars: 5.0,
    reviewsCount: 112,
    description: "Animación de primer nivel bajo una perspectiva teatral y elegante. Vestuarios profesionales importados que cuidan cada detalle actoral y estético.",
    images: ["https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=400"],
    supportedAges: "3 a 8 años",
    contactPhone: "+5491134567894",
    services: ["Recreadoras con trajes de gala", "Cuentacuentos de época", "Taller de coronitas naturales", "Pintacaritas artístico acuarelado"]
  },
  {
    id: "sup-06",
    name: "Glitter Bar Celestial",
    category: "Animadores",
    zone: "Toda la provincia de BsAs",
    priceLevel: "$",
    stars: 4.7,
    reviewsCount: 54,
    description: "Bar de glitter de alta gama para adolescentes y adultos. Gemas faciales exclusivas aplicadas por maquilladores especializados y purpurinas ecológicas.",
    images: ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567895",
    services: ["Gemas y apliques autoadhesivos", "Glitter ecológico", "Tatoos metalizados temporales", "Iluminación de estación de maquillaje"]
  },
  {
    id: "sup-07",
    name: "Beats & Vintage DJ",
    category: "DJ y sonido",
    zone: "Zona Norte / Oeste",
    priceLevel: "$$$",
    stars: 4.9,
    reviewsCount: 104,
    description: "DJ sets analógicos y digitales curados para eventos íntimos y corporativos. Iluminación escenográfica con esferas espejadas retro e iluminación focal.",
    images: ["https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567896",
    services: ["Discos de vinilo", "Iluminación indirecta cálida", "Sonido Hi-Fi discreto", "Micrófonos de alta fidelidad vintage"]
  },
  {
    id: "sup-08",
    name: "Atelier Papel & Seda",
    category: "Diseñadores de papelería",
    zone: "CABA Envíos Nacionales",
    priceLevel: "$$",
    stars: 4.9,
    reviewsCount: 79,
    description: "Diseño y realización de papelería y vajilla descartable premium. Papeles texturados de alto gramaje con acabados en lacre floreado y dorado caliente.",
    images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400"],
    contactPhone: "+5491134567897",
    services: ["Invitaciones hechas a mano", "Toppers para pastel calados", "Vajilla personalizada grabada", "Bolsas souvenir de lino con monograma"]
  }
];

export const PACKAGES: Package[] = [
  {
    id: "pkg-essential",
    name: "Paquete Esencial",
    tagline: "Ideal para eventos íntimos en casa con sobria personalización.",
    priceRange: "desde $150.000",
    features: [
      "Invitación digital personalizada con control interactivo de asistencia (RSVP).",
      "Vajilla descartable personalizada básica (24 platos, 24 vasos, servilletas impresas).",
      "Moodboard estético digital y recomendaciones de colores sugeridos.",
      "Acceso directo para guardar diseños y lista de 3 proveedores recomendados de tu zona.",
      "Asesoría básica personalizada por email."
    ],
    recommendedFor: "Cumpleaños infantiles íntimos o cenas caseras de adultos."
  },
  {
    id: "pkg-kids-premium",
    name: "Paquete Infantil Premium",
    tagline: "Celebraciones espectaculares con diseño unificado de ensueño.",
    priceRange: "desde $320.000",
    features: [
      "Diseño de mesa de dulces temática completo coordinado con globos orgánicos y fondo.",
      "Torta temática principal decorada con buttercream de autor más 24 cookies pintadas.",
      "Vajilla descartable premium personalizada grabada con el nombre e inicial del homenajeado.",
      "2 Recreadores premium de teatro infantil con personaje a elección.",
      "Sector de fotos iluminado con cartel con nombre hecho en corpóreo.",
      "Invitación digital animada con recordatorio automático a invitados."
    ],
    recommendedFor: "Cumpleaños infantiles de 2 a 10 años que buscan magia impecable.",
    isPopular: true
  },
  {
    id: "pkg-adult-elegant",
    name: "Paquete Adulto Elegante",
    tagline: "Sofisticación pura, gastronomía y atmósfera íntima descontracturada.",
    priceRange: "desde $450.000",
    features: [
      "Ambientación boho o clásica elegante con centros de mesa altos de flores de estación.",
      "Servicio de finger food premium (6 variedades saladas calientes y dulces).",
      "Barra de tragos y coctelería personalizada (sugerencias adaptadas a paleta de color).",
      "Iluminación indirecta cálida dimerizable, guirnaldas y focos colgantes de filamento.",
      "Organizador de música ambiental o coordinación básica con DJ de vinilos recomendado.",
      "Visualización en renders 3D de la mesa principal antes de contratar."
    ],
    recommendedFor: "Cumpleaños de décadas (30, 40, 50, 60 años), aniversarios y cenas exclusivas."
  },
  {
    id: "pkg-integral",
    name: "Paquete Integral de Autor",
    tagline: "La experiencia libre de estrés absoluta: diseñamos, coordinamos y ejecutamos todo.",
    priceRange: "desde $780.000",
    features: [
      "Servicio de Event Planning y coordinación in situ total de la jornada del evento.",
      "Visualización digital interactiva 3D del espacio completo aportado por el cliente.",
      "Contratación y check de agenda garantizada de proveedores de primer nivel sugeridos.",
      "Personalización premium absoluta de vajilla, bandejas, regalos souvenir y papelería fina.",
      "Arreglos florales de autor a gran escala combinados con globos orgánicos flotantes de helio.",
      "Catering buffet de gala completo con personal de servicio de primer nivel y barra libre premium."
    ],
    recommendedFor: "Casamientos íntimos, bautismos grandes, baby showers y eventos corporativos selectos."
  }
];

export const PRESETS = [
  {
    title: "Cumpleaños infantil · 5 años · Flores del Bosque",
    palette: ["#D8B7A3", "#C8A86B", "#FAF7F2"],
    decor: "Guirnaldas de globos orgánicos rosa suave y arena, vajilla de cerámica artesanal con reborde rústico de autor, luces de hadas cálidas y arreglos florales silvestres sobre gaza de lino lavado.",
    food: "Macarons de lavanda silvestre, cookies talladas con motivos botánicos, bocaditos de frutos rojos y tartaletas de higo orgánico.",
    activity: "Taller interactivo de pressed flowers y diseño de coronitas silvestres naturales guiado por talleristas especializadas.",
    colorsLabel: "Nude, Oro Apagado & Blanco Cálido",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Cumpleaños adulto · 40 años · Cena elegante",
    palette: ["#5A4638", "#7A746E", "#C8A86B"],
    decor: "Mesa imperial de madera rústica lavada, individuales de lino color marrón elegante, velas aromáticas de cera de abejas y vajilla de cerámica artesanal.",
    food: "Tabla premium con quesos Brie curados, jamón ibérico descorado, pinchos de higos asados, shots de carpaccio trufado y vino boutique.",
    activity: "Cata guiada interactiva de cepas no tradicionales por sommelier de la casa y saxofonista tocando bajo luz tenue.",
    colorsLabel: "Marrón Elegante, Gris Cálido & Dorados",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Baby shower · Estilo natural",
    palette: ["#FAF7F2", "#E8DCCB", "#FAF7F2"],
    decor: "Follaje forestal de eucaliptos secos y trigo trenzado, mantelería de algodón puro arrugado, detalles en madera clara y columpios florales.",
    food: "Brunch buffet con focaccias tiernas de masa madre, yogur natural con granola tostada, limonadas con lavanda y mini tarta Tatin.",
    activity: "Taller interactivo de bordado de baberos de lino o pintura sobre madera para la futura habitación del bebé.",
    colorsLabel: "Blanco Cálido, Arena Lavada & Eucalipto",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Evento corporativo · Lanzamiento de marca",
    palette: ["#7A746E", "#FAF7F2", "#C8A86B"],
    decor: "Tótems de metal satinado estructurados con follaje asimétrico escandinavo, stands de vajilla descartable corporativa con logo quemado a láser.",
    food: "Finger food de autor selecto: mini tarta forestal de hongos portobello rústica, sushi maki gourmet y barra de café de especialidad.",
    activity: "Estación de grabado en vivo donde los invitados personalizan su libreta de lino institucional con prensas calientes doradas.",
    colorsLabel: "Platino Gris, Hueso & Detalles Oro",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600"
  }
];

export interface Dish {
  name: string;
  pricePerPerson: number;
  description: string;
  image: string;
}

export interface CuisineOption {
  id: string;
  name: string;
  supplierName: string;
  supplierContact: string;
  dishes: Dish[];
}

export interface SweetTableOption {
  name: string;
  pricePerUnit: number;
  description: string;
  image: string;
}

export const SWEET_TABLE_OPTIONS: SweetTableOption[] = [
  {
    name: "Cremoso Lemon Pie de Autor",
    pricePerUnit: 1400,
    description: "Masa fina sablée crujiente, crema de limón asidula y abundante merengue italiano dorado con soplete.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Rogel Tradicional de Dulce de Leche",
    pricePerUnit: 1600,
    description: "Mil hojas crocantes súper finas rellenas de generosas capas de dulce de leche repostero premium y cubierto de merengue seco italiano.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Chocotorta Estilo Postre de Copa",
    pricePerUnit: 1300,
    description: "Galletitas Chocolinas embebidas en almíbar de café, crema helada de dulce de leche con queso crema y hilos negros de cacao.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "New York Cheesecake de Frutos Rojos ácidos",
    pricePerUnit: 1800,
    description: "De horneado lento, base crocante de galletas, crema suave de queso philadelphia y culis casero de frambuesas y blueberries.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Mini Alfajorcitos de Maicena de Festejo",
    pricePerUnit: 900,
    description: "Súper tiernos que se deshacen en la boca, rellenos de dulce de leche clásico y rebozados con coco rallado fino alrededor.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Crumble de Manzana Canela Entibiado",
    pricePerUnit: 1400,
    description: "Manzanas caramelizadas al jerez especiadas con canela suave de ceilán bajo cubierta gruesa crocante de almendras y manteca.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Key Lime Pie de Lima Silvestre",
    pricePerUnit: 1500,
    description: "Base crujiente de galletas con un refrescante relleno cremoso elaborado con jugo concentrado de lima y ralladura sutil.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Mini Trifle de Frutillas con Crema Chantilly",
    pricePerUnit: 1200,
    description: "Frutillas asortidas al almíbar liviano acompañadas de sponge cake húmedo, crema batida chantilly fresca y toque silvestre.",
    image: "https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?auto=format&fit=crop&q=80&w=400"
  }
];

export const CUISINES_DATA: CuisineOption[] = [
  {
    id: "mediterranea",
    name: "Mediterránea / Italiana de Gala",
    supplierName: "Catering Ambrosía",
    supplierContact: "+54 9 11 3456-7891",
    dishes: [
      {
        name: "Bruschetta Caprese con Pesto de Albahaca",
        pricePerPerson: 1800,
        description: "Pan brioche artesanal tostado, tomates cherry confitados, mozzarella hilada de búfala y emulsión de albahaca fresca.",
        image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Canelones de Espinaca y Almendras Crujientes",
        pricePerPerson: 2200,
        description: "Pasta casera fina enrollada, espinaca salteada a la crema de nuez moscada y lluvia de almendras tostadas fileteadas.",
        image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Risotto de Hongos Portobello al Azafrán",
        pricePerPerson: 2800,
        description: "Arroz arborio premium cocido lentamente con caldo de hongos silvestres, portobellos asados, hebras de azafrán español y parmesano.",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Pizzetas con Rúcula y Jamón Crudo",
        pricePerPerson: 1900,
        description: "Mini discos crujientes de pizza de fermentación lenta, queso provolone, jamón serrano y hojas de rúcula de huerta.",
        image: "https://images.unsplash.com/photo-151304890138-7c749659a591?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Carpaccio de Lomo con Alcaparras y Pecorino",
        pricePerPerson: 2500,
        description: "Finísimas láminas de lomo de novillo curado, aceite de oliva virgen extra, alcaparras baby y virutas de queso estacionado.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Ravioles Fritos Rebozados con Filetto",
        pricePerPerson: 2300,
        description: "Ravioles caseros rellenos de ricota y nuez, fritos a la minuta y servidos con dip de tomates asados especiados.",
        image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Arancinis de Fontina y Aceitunas Negras",
        pricePerPerson: 2100,
        description: "Croquetas de arroz risotto crocantes rellenas de queso fontina fundente y aceitunas, rebozadas en panko fino.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Focaccia de Romero con Mortadela y Pistacho",
        pricePerPerson: 2400,
        description: "Trozos de focaccia esponjosa con aceite de oliva, coronados con fetas de mortadela con pistachos y stracciatella fresca.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "criolla",
    name: "Criolla / Asado de Autor",
    supplierName: "Fuegos Criollos S.A.",
    supplierContact: "+54 9 11 4455-8899",
    dishes: [
      {
        name: "Mini Choripanes Gourmet con Chimichurri ahumado",
        pricePerPerson: 1500,
        description: "Chorizo artesanal premium de puro cerdo sobre tierno pan figaza casero con salsas criollas maceradas.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Empanaditas de Lomo cortadas a cuchillo",
        pricePerPerson: 1200,
        description: "Relleno húmedo sazonado cocido al horno de barro tradicional con masa hojaldrada hecha con grasa fina de pella.",
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Brochetas de Lomo premium con Vegetales Ahumados",
        pricePerPerson: 2600,
        description: "Trozos tiernos de lomo de novillo macerados a las brasas de quebracho colorado, cebolla morada y pimientos asados.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Provoletas Crocantes con Oliva y Orégano",
        pricePerPerson: 1600,
        description: "Platito templado de provolone asado crujiente por fuera con un corazón fundente, orégano de la sierra y aceite de oliva.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Sándwich de Vacío de Larga Cocción en Figacita",
        pricePerPerson: 2800,
        description: "Tiras de vacío braseadas por 6 horas que se desarman solas, servidas en figaza tibia con hilos de salsa criolla de colores.",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Pinchos de Mollejas Crujientes al Limón",
        pricePerPerson: 2400,
        description: "Mollejitas de corazón doradas a la plancha crocantes con jugo cítrico, sal marina entrefina y perejil fresco de huerto.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Tabla de Fiambres y Quesos de Campo seleccionada",
        pricePerPerson: 2500,
        description: "Bondiola de chancho curada, salame de Mercedes, queso de campo, paté rústico y aceitunas marinadas en hierbas silvestres.",
        image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Pinchos de Pollo deshuesado a la barbacoa criolla",
        pricePerPerson: 1900,
        description: "Trocitos jugosos de patamuslo marinados al limón y tomillo con pinceladas de barbacoa dulce casera.",
        image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "sushi",
    name: "Sushi & Asian Fusion Premium",
    supplierName: "Kyoto Sushi Lounge",
    supplierContact: "+54 9 11 9988-7766",
    dishes: [
      {
        name: "Rolls Premium Asortidos (Salmon & Avocado)",
        pricePerPerson: 3200,
        description: "Combinado de maki rolls, niguiris y geishas con salmón rosado chileno fresco, palta hass y cream sutil.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Gyozas de Cerdo y Verdeo al Vapor con Salsa Ponzu",
        pricePerPerson: 2100,
        description: "Masa fina asiática rellena de carne picada sazonada con jengibre y cebolla de verdeo tierna servidas con aderezo cítrico.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Arroz Yakimeshi salteado al Wok de Vegetales",
        pricePerPerson: 1800,
        description: "Arroz de grano corto salteado a alta temperatura con sésamo, tortilla de huevo picada, zanahoria, zapallito y brotes orgánicos.",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Harumakis Tiernos de Primavera Fritos",
        pricePerPerson: 1400,
        description: "Crocantes arrollados rellenos con juliana de lomo de ternera tierna, verdeo, repollo blanco y salsa sweet chili para entibiar.",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Bao al Vapor con Panceta Glaseada",
        pricePerPerson: 2400,
        description: "Panecillos ultra esponjosos cocidos al vapor rellenos de tocino tierno laqueado al wok, pepinillos encurtidos agridulces y sésamo.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Geishas de Salmón y Brie Flambeadas",
        pricePerPerson: 2900,
        description: "Láminas frescas de salmón rosado envolviendo suntuoso queso brie, flambeado con mini soplete y rociado con reducción de salsa de soja.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Tiradito Cremoso de Pesca Blanca y Coco",
        pricePerPerson: 2605,
        description: "Cortes transversales de lenguado fresco marinados en emulsión de leche de coco, fruta de pasión maracuyá y chile fresco.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Yakitori Brochetas de Pollo y Salsa Teriyaki",
        pricePerPerson: 2200,
        description: "Clásicos pinchos de pollo laqueados con salsa teriyaki reducida sobre colchón fino de sésamo blanco tostado.",
        image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "fastfood",
    name: "Fast Food Gourmet / American Bites",
    supplierName: "Gourmet Street Food",
    supplierContact: "+54 9 11 5566-2211",
    dishes: [
      {
        name: "Mini Cheddar Burgers en Pan de Papa Casero",
        pricePerPerson: 1900,
        description: "Mini medallones desmechados de carne seleccionada blend smash con doble feta de auténtico cheddar inglés.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Papas Fritas Rústicas con Trufas y Parmesano",
        pricePerPerson: 1200,
        description: "Bastones crocantes fritos con piel marinados en aceite de trufa blanca piamontesa, escamas de parmesano curado.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Sándwiches de Bondiola Desmechada a la Barbacoa",
        pricePerPerson: 2200,
        description: "Pulled pork de cerdo cocido a fuego super lento por 8 horas desarmado con salsa barbacoa especiada en pan brioche.",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Crispy Chicken Nuggets Caseros de Pollo",
        pricePerPerson: 1600,
        description: "Supremas tiernas de pollo en adobo casero rebozadas en pan rallado panko súper crocante con dip de barbacoa de miel.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mozzarella Sticks Hilados con Alioli",
        pricePerPerson: 1500,
        description: "Dedos de queso mozzarella derretidos y estirados recubiertos de harina, huevo y panko fritos con alioli casero de ajo asado.",
        image: "https://images.unsplash.com/photo-1531749668029-2db88e4b76ce?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Hot Dog Micro Gourmet con Papitas Pay",
        pricePerPerson: 1400,
        description: "Salchicha alemana de gran sabor, pan tierno de viena, lluvia crocante de patatas fritas desmenuzadas e hilos de cheddar tibio.",
        image: "https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Tacos crujientes de Pulled Beef",
        pricePerPerson: 2000,
        description: "Mini carcasas de taco crujientes rellenas de vacío sazonado desmechado de altísima terneza, cebolla y verdeo.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Aros de Cebolla Crocantes con Barbacoa",
        pricePerPerson: 1300,
        description: "Clásicos aros de cebolla rebozados con panko fritos dorados a la minuta, acompañados de dip barbacoa ahumada.",
        image: "https://images.unsplash.com/photo-1531749668029-2db88e4b76ce?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "mexicana",
    name: "Mexicana / Taco Bar Interactive",
    supplierName: "Tacos & Margaritas Co.",
    supplierContact: "+54 9 11 7722-1133",
    dishes: [
      {
        name: "Tacos de Carne Al Pastor con Piña Asada",
        pricePerPerson: 1900,
        description: "Cerditas marinadas asadas en trompo, cilantro fresco picado y gajos de piña dulce en tortilla caliente de maíz.",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Quesadilla con Queso Fundido y Fajitas de Pollo",
        pricePerPerson: 1700,
        description: "Tortilla de trigo tostada de gran tamaño rellena de mixtura de quesos derretidos y jugosa pechuga fileteada.",
        image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Totopos Crujientes con guacamole fresco real",
        pricePerPerson: 1300,
        description: "Triángulos fritos de maíz de bajo gramaje acompañados con crema de palta triturada rústica, tomate, cebolla y lima.",
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Flautas de Pollo Desmechado Crujientes",
        pricePerPerson: 1500,
        description: "Tacos fritos de tortilla de maíz enrollados apretadamente rellenos con pechuga deshilachada sazonada, queso crema y jalapeño.",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Fajitas Mixtas al Wok de Carne y Ave",
        pricePerPerson: 2200,
        description: "Tiras jugosas de entrecot y pechuga asadas al wok, pimientos tricolor asados, cebollas caramelizadas de verdeo aromáticas.",
        image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Nachos de Maíz con Cheddar Caliente",
        pricePerPerson: 1400,
        description: "Totopos salados de maíz crujientes cubiertos de una densa salsa cremosa fundida de cheddar artesanal tibio.",
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Burritos de Porotos Negros y Queso",
        pricePerPerson: 1800,
        description: "Masa fina de trigo enrollada rellena de porotos refritos sazonados, queso tybo fundido y arroz parboil.",
        image: "https://images.unsplash.com/photo-1626700051175-6518c4793f0f?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Empanaditas Mexicanas de Queso y Elote",
        pricePerPerson: 1450,
        description: "Empanaditas crujientes fritas de maíz blanco rellenas de choclo dulce desgranado, cebolla asada y queso cremoso.",
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "patagonica",
    name: "Patagónica de Autor & Carnes Curadas",
    supplierName: "Bosque Patagónico Catering",
    supplierContact: "+54 9 294 489-0012",
    dishes: [
      {
        name: "Tabla de Fiambres Ahumados de la Patagonia",
        pricePerPerson: 2600,
        description: "Laminas de ciervo ahumado rústico, queso de cabra estacionado, jamón crudo de jabalí, paté artesanal de trucha y hongos.",
        image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Burgers de Cordero Patagónico al Ajillo",
        pricePerPerson: 2400,
        description: "Mini hamburguesas gourmet elaboradas con tierno cordero, ajo asado de huerto, rúcula fresca y queso provoleta derretido.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Empanaditas de Cordero Braseado al Malbec",
        pricePerPerson: 1400,
        description: "Pequeñas empanadas artesanales rellenas de carne de cordero asado lentamente al vino tinto de la cordillera.",
        image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Crostinis de Trucha Ahumada y Eneldo",
        pricePerPerson: 2300,
        description: "Rodajas crujientes de pan de centeno pinceladas con queso crema perfumado al eneldo y fetas de trucha curada fina.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Croquetas crujientes de Cordero aromatizadas con Hinojo",
        pricePerPerson: 1950,
        description: "Bocados fritos redondos rellenos de estofado cremoso de cordero patagónico con semillas tiernas de hinojo silvestre.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Bruschetta de Champiñones del Bosque Pinos y Gruyère",
        pricePerPerson: 1800,
        description: "Pan de masa madre tostado cubierto de hongos silvestres salteados con manteca, ajo tierno y queso suizo gruyère gratinado.",
        image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Pinchos de Jabalí Glaseados a la Cerveza Negra",
        pricePerPerson: 2500,
        description: "Brochetas de carne tierna de jabalí reducida en salsa espesada de cerveza bock patagónica de autor.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Puntitas de papas rústicas de montaña horneadas",
        pricePerPerson: 1350,
        description: "Papas andinas horneadas crujientes espolvoreadas con romero fresco de jardín, merkén ahumado y sal entrefina.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400"
      }
    ]
  },
  {
    id: "vegana",
    name: "Vegana / Ecológica de Vanguardia",
    supplierName: "Savia Root Real Food",
    supplierContact: "+54 9 11 6565-3344",
    dishes: [
      {
        name: "Hummus de Remolacha con Bastoncitos de Zanahoria",
        pricePerPerson: 1300,
        description: "Emulsión sedosa de garbanzos y remolacha asada dulce acompañados de crujientes bastones de vegetales orgánicos.",
        image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Tacos de Gírgolas Asadas con Guacamole Fino",
        pricePerPerson: 1800,
        description: "Gírgolas de cultivo local laqueadas, cebolla morada encurtida y pasta cremosa de palta en tortilla de maíz tibia.",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Falafels Dorados con Dip de Crema de Sésamo Tahine",
        pricePerPerson: 1550,
        description: "Bocaditos de garbanzos y perejil fresco fritos muy crujientes con dip refrescante de pasta sésamo y jugo de limón.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Ceviche Vegano de Champiñones y Mango Dulce",
        pricePerPerson: 1700,
        description: "Dados de champiñones parís frescos, láminas de cebolla morada, cubos de mango y un fresco marinado cítrico de lima.",
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Pinchos de Tofu Ahumado crujiente con Teriyaki",
        pricePerPerson: 1650,
        description: "Cubos de tofu orgánico rebozados y fritos bañados en reducción de salsa teriyaki japonesa y cebolla de verdeo.",
        image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Sandwichito de Berenjena Grillada y Tomate Seco",
        pricePerPerson: 1600,
        description: "Berenjenas tiernas asadas, tomates de huerta hidratados, hojas grandes de albahaca fresca en pancito integral ciabatta.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Mini Croquetas de Lentejas Turcas con finas hierbas",
        pricePerPerson: 1450,
        description: "Croquetitas asadas a base de lentejas coloradas procesadas con comino, cebolla de verdeo y perejil fresco picado.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400"
      },
      {
        name: "Nachos de calabaza con aderezo de castañas rústico",
        pricePerPerson: 1400,
        description: "Totopos crujientes de calabaza horneados con sal de mar, acompañados de aderezo untuoso fermentado de castañas de cajú.",
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=400"
      }
    ]
  }
];
