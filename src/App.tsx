import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EventConfigInput, EventTheme } from "./components/types";
import { PRESETS, THEMES_INFO } from "./components/data";
import Header from "./components/Header";
import CustomizerForm from "./components/CustomizerForm";
import ServicesVisualizer from "./components/ServicesVisualizer";
import VisualWorkspace from "./components/VisualWorkspace";
import BudgetCalculator from "./components/BudgetCalculator";
import InvitationsSimulator from "./components/InvitationsSimulator";
import SupplierMarketplace from "./components/SupplierMarketplace";
import PaymentModule from "./components/PaymentModule";
import heroImage from "./assets/images/regenerated_image_1779476728787.webp";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1600",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1600"
];

function HeroBackgroundCarousel() {
  const [index, setIndex] = useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.img
          key={index}
          src={HERO_IMAGES[index]}
          alt={`Fiesta a Medida Background ${index + 1}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ x: "100%", opacity: 0.8 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "-100%", opacity: 0.8 }}
          transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        />
      </AnimatePresence>
      {/* Premium subtle overlay to keep text ultra contrasty and readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/94 to-white/80 md:bg-gradient-to-r md:from-white md:via-white/95 md:to-white/85 z-[1]"></div>
    </div>
  );
}
import { 
  Sparkles, 
  MapPin, 
  CheckCircle, 
  PartyPopper, 
  Palette, 
  ChevronRight, 
  HelpCircle, 
  Heart, 
  MessageSquare, 
  ShieldCheck, 
  Hourglass, 
  Layers, 
  UserCheck,
  LayoutDashboard,
  ArrowUpRight
} from "lucide-react";

// Wizard active steps configuration list
const WIZARD_STEPS = [
  { id: "creador-seccion", label: "Definición de Evento" },
  { id: "servicios-seccion", label: "Detalles & Servicios" },
  { id: "visualizador-seccion", label: "Visualización Interactiva" },
  { id: "presupuesto-seccion", label: "Presupuesto & Proveedor" },
  { id: "invitaciones-seccion", label: "Invitación Digital" }
];

export default function App() {
  const [activeTabSection, setActiveTabSection] = useState("inicio");
  const [displayMode, setDisplayMode] = useState<"pasos" | "continuo">("pasos");
  const [isEventPaid, setIsEventPaid] = useState(false);

  // Global shared state for event blueprint coordinates
  const [sharedConfig, setSharedConfig] = useState<EventConfigInput>({
    eventType: "Cumpleaños Infantil",
    hostName: "Sofía",
    hostAge: "5",
    guestsCount: 25,
    location: "Jardín o Quinta",
    eventZone: "CABA",
    budgetTier: "Medio",
    style: "Temático",
    theme: "Flores Silvestres Boho",
    colors: ["#D8B7A3", "#C8A86B", "#FAF7F2"],
    dietaryRestrictions: "Sin Restricciones",
    includeActivities: true,
    activitiesNote: "Recreadora temática",

    // Default tableware
    vajillaEnabled: true,
    vajillaWithCups: true,
    vajillaName: "Sofía",
    vajillaAge: "5",
    vajillaColor: "#D8B7A3",
    vajillaUploadedImg: null,

    // Default cake parameters
    cakeTiers: 2,
    cakeFrostingColor: "#FAF7F2",

    // Default gastronomy type & selected dishes
    foodType: "Pastelería Fina & Mesa de Té",
    selectedFoodItems: [
      "Trio de Macarons pintados en Polvo de Oro",
      "Cupcakes de Buttercream y Rosas de Jardín"
    ],

    // Default decor components
    decorElements: [
      "Arco orgánico de globos pastel satinados",
      "Guirnaldas microled de luz cálida",
      "Arreglos de rosas silvestres y eucaliptos de estación"
    ],
    ambientType: "jardin",
    tableclothStyle: "liso",
    density: "intermedio",
    showBalloons: true,
    showLights: true,
    showFlowers: true
  });

  const handleConfigChange = (newConfig: EventConfigInput) => {
    setSharedConfig(newConfig);
  };

  // Scroll active tab tracking
  React.useEffect(() => {
    if (displayMode === "pasos") return; // Keep tab routing static when using step pages

    const handleScroll = () => {
      // Dynamic scroll viewport detection using bounding rect visibility
      const sections = [
        "inicio",
        "como-funcionamiento",
        "creador-seccion",
        "servicios-seccion",
        "visualizador-seccion",
        "presupuesto-seccion",
        "invitaciones-seccion"
      ];

      let currentActive = "inicio";
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Is the element mostly visible inside the viewport bounds
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            currentActive = sectionId;
            break;
          }
        }
      }
      setActiveTabSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // execute immediately to catch positions
    return () => window.removeEventListener("scroll", handleScroll);
  }, [displayMode]);

  const handleScrollToSection = (sectionId: string) => {
    if (sectionId === "invitaciones-seccion" && !isEventPaid) {
      setTimeout(() => {
        const paymentElement = document.getElementById("seccion-pago-lock");
        if (paymentElement) {
          paymentElement.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          const budgetElement = document.getElementById("presupuesto-seccion");
          if (budgetElement) {
            budgetElement.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 50);
      alert("⚠️ Para acceder a las Invitaciones, primero debés completar la seña haciendo clic en 'Abonar evento' en la sección de Presupuesto.");
      return;
    }
    setActiveTabSection(sectionId);
    if (displayMode === "pasos") {
      // In steps mode, we transition views and scroll cleanly to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 50);
    }
  };

  const activeThemeMeta = THEMES_INFO.find(t => t.value === sharedConfig.theme) || THEMES_INFO[10];

  // Helper boolean to detect if we should render landing rows
  const isLandingSection = 
    activeTabSection === "inicio" || 
    activeTabSection === "como-funcionamiento" || 
    activeTabSection === "ejemplos-seccion";

  const renderStepFooter = (currentId: string) => {
    const currentIndex = WIZARD_STEPS.findIndex(s => s.id === currentId);
    if (currentIndex === -1) return null;
    const prevStep = currentIndex > 0 ? WIZARD_STEPS[currentIndex - 1] : null;
    const nextStep = currentIndex < WIZARD_STEPS.length - 1 ? WIZARD_STEPS[currentIndex + 1] : null;

    return (
      <div className="bg-white border-t border-brand-beige py-8 px-4 sm:px-6 lg:px-8 mt-12 rounded-2xl shadow-sm text-left">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {prevStep ? (
            <button
              onClick={() => handleScrollToSection(prevStep.id)}
              className="px-6 py-3 bg-white border border-brand-brown/40 hover:bg-brand-bg text-brand-brown text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer w-full sm:w-auto"
            >
              ← Volver al Paso anterior
            </button>
          ) : (
            <button
              onClick={() => handleScrollToSection("inicio")}
              className="px-6 py-3 bg-white border border-brand-brown/40 hover:bg-brand-bg text-brand-brown text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer w-full sm:w-auto"
            >
              ← Volver al Inicio
            </button>
          )}

          <div className="text-center text-xs text-brand-gray hidden md:block">
            Paso {currentIndex + 1} de {WIZARD_STEPS.length} · <strong>{WIZARD_STEPS[currentIndex].label}</strong>
          </div>

          {nextStep ? (
            <button
              onClick={() => handleScrollToSection(nextStep.id)}
              className="px-8 py-3 bg-brand-brown text-white hover:bg-brand-terracotta text-xs font-bold uppercase tracking-widest rounded shadow-md transition-all cursor-pointer flex items-center justify-center space-x-1.5 w-full sm:w-auto"
            >
              <span>Continuar al Paso siguiente</span>
              <span className="font-serif font-bold text-sm">→</span>
            </button>
          ) : (
            <button
              onClick={() => {
                const element = document.getElementById("presupuesto-seccion");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  handleScrollToSection("presupuesto-seccion");
                }
              }}
              className="px-8 py-3 bg-brand-terracotta text-white hover:bg-brand-brown text-xs font-bold uppercase tracking-widest rounded shadow-md transition-all cursor-pointer w-full sm:w-auto text-center"
            >
              ✓ Ver Presupuesto y Conectar
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-brown selection:bg-brand-nude/40 selection:text-brand-brown">
      
      {/* 1. STICKY NAVBAR */}
      <Header 
        activeSection={activeTabSection}
        onNavigate={handleScrollToSection}
        onCreateEventClick={() => handleScrollToSection("creador-seccion")}
      />

      {/* RENDER MODE switcher when in planning sections */}
      {!isLandingSection && (
        <div className="bg-white border-b border-brand-beige py-4 px-4 sticky top-20 z-40 shadow-xs">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Stepper bubbles */}
            <div className="flex items-center space-x-1.5 sm:space-x-3 overflow-x-auto max-w-full py-1">
              {WIZARD_STEPS.map((step, idx) => {
                const stepOrder = idx + 1;
                const isCurrent = activeTabSection === step.id;
                const isCompleted = WIZARD_STEPS.findIndex(s => s.id === activeTabSection) > idx;

                return (
                  <button
                    key={step.id}
                    onClick={() => handleScrollToSection(step.id)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      isCurrent
                        ? "bg-blue-600 text-white shadow-sm scale-102"
                        : isCompleted
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-brand-bg text-brand-brown/60 hover:text-brand-brown hover:bg-brand-beige/25"
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                      isCurrent ? "bg-white text-blue-600" : isCompleted ? "bg-emerald-500 text-white" : "bg-brand-beige text-brand-brown"
                    }`}>
                      {stepOrder}
                    </span>
                    <span>{step.label.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Display mode toggler button */}
            <div className="flex items-center bg-brand-bg p-1 rounded-lg border border-brand-beige shrink-0">
              <button
                onClick={() => setDisplayMode("pasos")}
                className={`px-3.5 py-1.5 rounded text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
                  displayMode === "pasos"
                    ? "bg-white text-blue-600 shadow-xs border border-brand-beige"
                    : "text-brand-brown/70 hover:text-brand-brown"
                }`}
              >
                Paso a Paso
              </button>
              <button
                onClick={() => {
                  setDisplayMode("continuo");
                  setTimeout(() => {
                    const el = document.getElementById(activeTabSection);
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 80);
                }}
                className={`px-3.5 py-1.5 rounded text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
                  displayMode === "continuo"
                    ? "bg-white text-brand-brown shadow-xs border border-brand-beige"
                    : "text-brand-brown/70 hover:text-brand-brown"
                }`}
              >
                Vista Unificada
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONDITION RENDER: PASO A PASO (SINGLE-PAGE WIZARD) VS CONTINUO (SCROLL STACK) */}
      {displayMode === "pasos" ? (
        <main className="transition-all duration-350">
          
          {/* Main Landing Sections of Steps Mode */}
          {isLandingSection && (
            <>
              {/* 2. HERO SECTION */}
              <section id="inicio" className="relative pt-12 pb-24 overflow-hidden">
                <HeroBackgroundCarousel />
                <div className="absolute top-10 left-10 right-10 bottom-10 border border-brand-beige/40 pointer-events-none hidden md:block z-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15 mt-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left Content column - 7 columns */}
                    <div className="lg:col-span-7 space-y-6 text-left">

                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-elegant font-bold tracking-tight text-brand-brown leading-[1.08] uppercase">
                        Tu evento ideal<br />
                        <span className="text-brand-terracotta relative">
                          diseñado a medida
                          <span className="absolute left-0 bottom-1.5 w-full h-1 bg-brand-gold/45 -z-10 rounded"></span>
                        </span>
                      </h1>

                      <p style={{ fontFamily: "'Times New Roman', Times, serif" }} className="text-base sm:text-lg text-brand-gray font-normal leading-relaxed max-w-xl">
                        Planificá, personalizá y visualizá cada detalle de tu celebración antes de contratar: decoración, comida de autor, vajilla descartable de autor y proveedores de primer nivel.
                      </p>

                      {/* CTAs */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                        <button
                          onClick={() => handleScrollToSection("creador-seccion")}
                          className="px-8 py-4 bg-brand-brown text-white text-xs font-bold uppercase tracking-widest rounded shadow-md hover:bg-brand-terracotta hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                        >
                          <span>Crear mi evento</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleScrollToSection("como-funcionamiento")}
                          className="px-8 py-4 bg-transparent border border-brand-brown/40 text-brand-brown text-xs font-bold uppercase tracking-widest rounded hover:bg-brand-beige/25 hover:border-brand-brown transition-all cursor-pointer text-center"
                        >
                          Ver cómo funciona
                        </button>
                      </div>

                      {/* Three benefits banners */}
                      <div className="pt-8 border-t border-brand-beige/60 grid grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                            Personalización
                          </p>
                          <p className="text-[11px] text-brand-gray leading-tight">
                            Comida, vajilla y paletas de colores unificadas.
                          </p>
                        </div>
                        <div className="space-y-1 border-l border-brand-beige pl-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                            Visualización
                          </p>
                          <p className="text-[11px] text-brand-gray leading-tight">
                            Moodboards interactivos y simulador espacial.
                          </p>
                        </div>
                        <div className="space-y-1 border-l border-brand-beige pl-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                            Proveedores
                          </p>
                          <p className="text-[11px] text-brand-gray leading-tight">
                            Vínculo directo con proveedores e instaladores de elite.
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Right Graphic column - 5 columns */}
                    <div className="lg:col-span-5 relative">
                      <div className="relative mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 max-w-sm sm:max-w-md lg:max-w-none">
                        <img 
                          src={heroImage} 
                          alt="Elegante mesa de té personalizada con vajilla fina" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow border border-brand-beige">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-brand-gold font-bold">Concepto Activo</span>
                              <span className="block text-xs font-bold text-brand-brown">{sharedConfig.eventType}</span>
                              <span className="block text-[10px] text-brand-gray">{sharedConfig.guestsCount} invitados · {sharedConfig.location}</span>
                            </div>
                            <div className="flex -space-x-1.5">
                              {sharedConfig.colors.map((c, idx) => (
                                <div 
                                  key={idx}
                                  className="w-5 h-5 rounded-full border border-white shadow-xs"
                                  style={{ backgroundColor: c }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-brand-gold/40 pointer-events-none hidden sm:block"></div>
                      <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-brand-gold/40 pointer-events-none hidden sm:block"></div>
                    </div>

                  </div>
                </div>
              </section>

              {/* 3. SECCIÓN "CÓMO FUNCIONA" */}
              <section id="como-funcionamiento" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-brand-beige relative">
                <div className="max-w-7xl mx-auto">
                  
                  <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
                      Proceso de Organización
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
                      ¿Cómo Funciona?
                    </h2>
                    <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
                    <p className="text-sm text-brand-gray leading-relaxed">
                      Esquematizamos tu celebración en cuatro etapas sumamente claras bajo un asesoramiento digital interactivo permanente.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      {
                        step: "Paso 1",
                        title: "Definí tu evento",
                        desc: "Indicá el tipo de celebración, anfitrión, presuntos invitados, locación tentativa, estilo estético general y presupuesto sugerido.",
                        bg: "bg-[#FAF9FF]"
                      },
                      {
                        step: "Paso 2",
                        title: "Personalizá cada detalle",
                        desc: "Elegí vajilla premium sustentable impresa con iniciales, bocadillos temáticos rústicos y bar de pastelería coordinado.",
                        bg: "bg-white"
                      },
                      {
                        step: "Paso 3",
                        title: "Visualizá la propuesta",
                        desc: "Recibí de inmediato representaciones estéticas en alta definición y simulador modular en 3D libre de dibujos.",
                        bg: "bg-[#FAF9FF]"
                      },
                      {
                        step: "Paso 4",
                        title: "Contactá proveedores",
                        desc: "Accedé a la planilla real totalizada y chateá directo con el proveedor por WhatsApp con toda tu planilla precargada.",
                        bg: "bg-white"
                      }
                    ].map((p, idx) => (
                      <div 
                        key={idx} 
                        className={`p-6 sm:p-8 rounded-xl border border-brand-beige/80 flex flex-col justify-between ${p.bg} shadow-xs hover:shadow transition-shadow`}
                      >
                        <div>
                          <span className="text-[11px] font-mono font-bold text-brand-terracotta uppercase tracking-wide block mb-1">
                            {p.step}
                          </span>
                          <h3 className="text-lg font-serif-elegant font-bold text-brand-brown mb-3">
                            {p.title}
                          </h3>
                          <p className="text-xs text-brand-gray/90 leading-relaxed">
                            {p.desc}
                          </p>
                        </div>
                        <div className="w-full h-px bg-brand-beige/60 mt-6 pt-1 flex items-center justify-end">
                          <span className="text-xs font-bold text-brand-gold">0{idx + 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </section>

              {/* 12. SECCIÓN DE EJEMPLOS DE EVENTOS */}
              <section id="ejemplos-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-brand-beige">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
                      Casos Reales Hechos Realidad
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
                      Inspirate con Ejemplos Coordinados
                    </h2>
                    <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
                    <p className="text-sm text-brand-gray leading-relaxed">
                      Analizá cómo combinan las paletas de color, vajillas temáticas y comida en estos casos emblemáticos resueltos de forma coherente.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PRESETS.map((item, idx) => (
                      <div 
                        key={idx}
                        className="bg-[#FAF9FF] p-6 rounded-2xl border border-brand-beige/80 scroll-p-2 text-left flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold">Concepto #{idx + 1}</span>
                          </div>
                          
                          {item.image && (
                            <div className="w-full h-40 rounded-xl overflow-hidden shadow-xs border border-brand-beige/30 relative group bg-brand-beige/10">
                              <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          )}

                          <h4 className="text-base font-serif-elegant font-bold text-brand-brown leading-tight">
                            {item.title}
                          </h4>
                          
                          <div className="flex items-center space-x-1 border-y border-brand-beige/40 py-2">
                            {item.palette.map((palHex, pIdx) => (
                              <div 
                                key={pIdx}
                                className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                                style={{ backgroundColor: palHex }}
                              />
                            ))}
                            <span className="text-[9px] font-mono text-brand-gray ml-2">{item.colorsLabel}</span>
                          </div>

                          <div className="space-y-2.5 text-[11px] text-brand-gray">
                            <div>
                              <strong className="text-brand-brown uppercase text-[9px] block">Ambientación:</strong>
                              <p className="leading-tight">{item.decor}</p>
                            </div>
                            <div>
                              <strong className="text-brand-brown uppercase text-[9px] block">Catering:</strong>
                              <p className="leading-tight">{item.food}</p>
                            </div>
                            <div>
                              <strong className="text-brand-brown uppercase text-[9px] block">Actividad sugerida:</strong>
                              <p className="leading-tight">{item.activity}</p>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 mt-4 border-t border-brand-beige/40">
                          <button
                            onClick={() => {
                              const mappedTheme = item.title.includes("Flores") ? "Flores Silvestres Boho" : item.title.includes("adulto") ? "Casino Night Royale" : item.title.includes("shower") ? "Spa Day Premium" : "Harry Potter Magic";
                              setSharedConfig({
                                ...sharedConfig,
                                theme: mappedTheme,
                                colors: item.palette,
                                guestsCount: item.title.includes("Flores") ? 25 : item.title.includes("adulto") ? 40 : 20
                              });
                              handleScrollToSection("creador-seccion");
                            }}
                            className="w-full py-1.5 bg-white text-brand-brown hover:bg-brand-brown hover:text-white border border-brand-beige rounded text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                          >
                            Usar este concepto
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ACTIVE STEP PORTION IN STEP-BY-STEP MODE */}
          {!isLandingSection && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-all duration-300">
              
              {activeTabSection === "creador-seccion" && (
                <div id="creador-seccion" className="animate-fade-in">
                  <CustomizerForm 
                    config={sharedConfig}
                    onConfigChange={handleConfigChange}
                    onGenerateClick={() => {
                      handleScrollToSection("servicios-seccion");
                    }}
                  />
                  {renderStepFooter("creador-seccion")}
                </div>
              )}

              {activeTabSection === "servicios-seccion" && (
                <div id="servicios-seccion" className="animate-fade-in">
                  <ServicesVisualizer 
                    config={sharedConfig}
                    onConfigChange={handleConfigChange}
                  />
                  {renderStepFooter("servicios-seccion")}
                </div>
              )}

              {activeTabSection === "visualizador-seccion" && (
                <div id="visualizador-seccion" className="space-y-12 animate-fade-in">
                  
                  {/* Visualizer view */}
                  <VisualWorkspace 
                    config={sharedConfig} 
                    onConfigChange={handleConfigChange} 
                  />

                  {/* Moodboard view */}
                  <section id="moodboard-seccion" className="py-16 px-6 sm:px-9 bg-white rounded-2xl border border-brand-beige shadow-xs text-left">
                    <div className="max-w-5xl mx-auto">
                      <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-2">
                          Coherencia Cromática de tu Evento
                        </span>
                        <h2 className="text-2.5xl font-serif-elegant font-bold text-brand-brown tracking-tight">
                          Tu Moodboard de Inspiración Coherente
                        </h2>
                        <div className="w-12 h-0.5 bg-brand-gold mx-auto my-3"></div>
                        <p className="text-xs text-brand-gray leading-relaxed">
                          Cada propuesta se unifica rigurosamente en un moodboard digital. De esta forma, evaluás instantáneamente si la vajilla con logotipo rima cromáticamente con la mesa de postres o los globos orgánicos.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 01</span>
                            <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Esquema del Concepto</h4>
                            <p className="text-[11.5px] text-brand-gray mb-4">La armonía de color determina la elección de linos, flores secas, vajilla estampada e iluminación dimerizada.</p>
                          </div>
                          <div className="bg-white p-3 rounded-lg border border-brand-beige space-y-2">
                            <span className="block text-[9px] font-bold text-brand-brown uppercase">Paleta Sincronizada:</span>
                            <div className="flex items-center space-x-2">
                              {sharedConfig.colors.map((cHex, i) => (
                                <div key={i} className="flex flex-col items-center">
                                  <div className="w-8 h-8 rounded-full border border-black/10 shadow-xs" style={{ backgroundColor: cHex }}></div>
                                  <span className="text-[8px] font-mono text-brand-gray mt-1">{cHex}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 02</span>
                            <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Vajilla de Autor</h4>
                            <p className="text-[11.5px] text-brand-gray mb-4">Niveladora absoluta del estilismo sobre mesas principales de postres y recepciones calientes.</p>
                          </div>
                          <div className="p-3 bg-white rounded-lg border border-brand-beige flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full border border-brand-gold flex items-center justify-center font-bold text-[9px] bg-white text-brand-brown text-center uppercase" style={{ backgroundColor: sharedConfig.colors[0] }}>
                              <span>{sharedConfig.hostName.slice(0, 4)}</span>
                            </div>
                            <div className="text-left leading-none">
                              <span className="block text-[8px] font-bold text-brand-terracotta uppercase">Vajilla</span>
                              <span className="block text-[11px] font-bold text-brand-brown mt-0.5">Línea personalizada</span>
                              <span className="block text-[9.5px] text-brand-gray mt-0.5">Biodegradable</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 03</span>
                            <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Sugerencia Gastronómica</h4>
                            <p className="text-[11.5px] text-brand-gray mb-4">Garantizamos una estética unificada. Alimentos pintados o decorados con las mismas gamas de color.</p>
                          </div>
                          <div className="p-3.5 bg-white rounded-lg border border-brand-beige text-xs text-brand-brown/95 font-medium leading-relaxed italic">
                            "{activeThemeMeta.comidaPreset || "Cookies talladas, macarons pintados con oro comestible y variedad de finger sandwiches."}"
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {renderStepFooter("visualizador-seccion")}
                </div>
              )}

              {activeTabSection === "presupuesto-seccion" && (
                <div id="presupuesto-seccion" className="space-y-12 animate-fade-in">
                  
                  {/* Budget View */}
                  <BudgetCalculator 
                    config={sharedConfig}
                    onConfigChange={handleConfigChange}
                  />

                  {/* Supplier Marketplace */}
                  <SupplierMarketplace />

                  {/* Simulated Checkout Payment Form */}
                  <PaymentModule 
                    config={sharedConfig}
                    isPaid={isEventPaid}
                    onPaymentSuccess={() => setIsEventPaid(true)}
                    onNavigateToInvitations={() => handleScrollToSection("invitaciones-seccion")}
                  />

                  {renderStepFooter("presupuesto-seccion")}
                </div>
              )}

              {activeTabSection === "invitaciones-seccion" && (
                <div id="invitaciones-seccion" className="animate-fade-in">
                  <InvitationsSimulator 
                    config={sharedConfig} 
                    onConfigChange={handleConfigChange} 
                  />
                  {renderStepFooter("invitaciones-seccion")}
                </div>
              )}

            </div>
          )}

        </main>
      ) : (
        /* CONTINUOUS MODE LOGIC (STANDARDIZED SCROLL CONTAINER WITH NO CUT-OFF LAYOUTS) */
        <main className="transition-all duration-350 space-y-6">
          
          <section id="inicio">
            {/* 2. HERO SECTION */}
            <section className="relative pt-12 pb-24 overflow-hidden">
              <HeroBackgroundCarousel />
              <div className="absolute top-10 left-10 right-10 bottom-10 border border-brand-beige/40 pointer-events-none hidden md:block z-10"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Content column - 7 columns */}
                  <div className="lg:col-span-7 space-y-6 text-left">

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-elegant font-bold tracking-tight text-brand-brown leading-[1.08] uppercase">
                      Tu evento ideal<br />
                      <span className="text-brand-terracotta relative">
                        diseñado a medida
                        <span className="absolute left-0 bottom-1.5 w-full h-1 bg-brand-gold/45 -z-10 rounded"></span>
                      </span>
                    </h1>

                    <p style={{ fontFamily: "'Times New Roman', Times, serif" }} className="text-base sm:text-lg text-brand-gray font-normal leading-relaxed max-w-xl">
                      Planificá, personalizá y visualizá cada detalle de tu celebración antes de contratar: decoración, comida de autor, vajilla descartable de autor y proveedores de primer nivel.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                      <button
                        onClick={() => handleScrollToSection("creador-seccion")}
                        className="px-8 py-4 bg-brand-brown text-white text-xs font-bold uppercase tracking-widest rounded shadow-md hover:bg-brand-terracotta hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <span>Crear mi evento</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleScrollToSection("como-funcionamiento")}
                        className="px-8 py-4 bg-transparent border border-brand-brown/40 text-brand-brown text-xs font-bold uppercase tracking-widest rounded hover:bg-brand-beige/25 hover:border-brand-brown transition-all cursor-pointer text-center"
                      >
                        Ver cómo funciona
                      </button>
                    </div>

                    {/* Three benefits banners */}
                    <div className="pt-8 border-t border-brand-beige/60 grid grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                          Personalización
                        </p>
                        <p className="text-[11px] text-brand-gray leading-tight">
                          Comida, vajilla y paletas de colores unificadas.
                        </p>
                      </div>
                      <div className="space-y-1 border-l border-brand-beige pl-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                          Visualización
                        </p>
                        <p className="text-[11px] text-brand-gray leading-tight">
                          Moodboards interactivos y simulador espacial.
                        </p>
                      </div>
                      <div className="space-y-1 border-l border-brand-beige pl-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                          Proveedores
                        </p>
                        <p className="text-[11px] text-brand-gray leading-tight">
                          Vínculo directo con proveedores e instaladores de elite.
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Right Graphic column - 5 columns */}
                  <div className="lg:col-span-5 relative">
                    <div className="relative mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 max-w-sm sm:max-w-md lg:max-w-none">
                      <img 
                        src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600" 
                        alt="Elegante mesa de té personalizada con vajilla fina" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow border border-brand-beige">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="block text-[9px] uppercase tracking-widest text-[#C8A86B] font-bold">Concepto Activo</span>
                            <span className="block text-xs font-bold text-brand-brown">{sharedConfig.eventType}</span>
                            <span className="block text-[10px] text-brand-gray">{sharedConfig.guestsCount} invitados · {sharedConfig.location}</span>
                          </div>
                          <div className="flex -space-x-1.5">
                            {sharedConfig.colors.map((c, idx) => (
                              <div 
                                key={idx}
                                className="w-5 h-5 rounded-full border border-white shadow-xs"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          </section>

          <section id="como-funcionamiento">
            {/* 3. SECCIÓN "CÓMO FUNCIONA" */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-brand-beige relative">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
                    Proceso de Organización
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
                    ¿Cómo Funciona?
                  </h2>
                  <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
                  <p className="text-sm text-brand-gray leading-relaxed">
                    Esquematizamos tu celebración en cuatro etapas sumamente claras bajo un asesoramiento digital interactivo permanente.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    {
                      step: "Paso 1",
                      title: "Definí tu evento",
                      desc: "Indicá el tipo de celebración, anfitrión, presuntos invitados, locación tentativa, estilo estético general y presupuesto sugerido.",
                      bg: "bg-[#FAF9FF]"
                    },
                    {
                      step: "Paso 2",
                      title: "Personalizá cada detalle",
                      desc: "Elegí vajilla premium sustentable impresa con iniciales, bocadillos temáticos rústicos y bar de pastelería coordinado.",
                      bg: "bg-white"
                    },
                    {
                      step: "Paso 3",
                      title: "Visualizá la propuesta",
                      desc: "Recibí de inmediato representaciones estéticas en alta definición y simulador modular en 3D libre de dibujos.",
                      bg: "bg-[#FAF9FF]"
                    },
                    {
                      step: "Paso 4",
                      title: "Contactá proveedores",
                      desc: "Accedé a la planilla real totalizada y chateá directo con el proveedor por WhatsApp con toda tu planilla precargada.",
                      bg: "bg-white"
                    }
                  ].map((p, idx) => (
                    <div 
                      key={idx} 
                      className={`p-6 sm:p-8 rounded-xl border border-brand-beige/80 flex flex-col justify-between ${p.bg} shadow-xs hover:shadow transition-shadow`}
                    >
                      <div>
                        <span className="text-[11px] font-mono font-bold text-brand-terracotta uppercase tracking-wide block mb-1">
                          {p.step}
                        </span>
                        <h3 className="text-lg font-serif-elegant font-bold text-brand-brown mb-3">
                          {p.title}
                        </h3>
                        <p className="text-xs text-brand-gray/90 leading-relaxed">
                          {p.desc}
                        </p>
                      </div>
                      <div className="w-full h-px bg-brand-beige/60 mt-6 pt-1 flex items-center justify-end">
                        <span className="text-xs font-bold text-brand-gold">0{idx + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </section>

          <section id="creador-seccion" className="py-8">
            <CustomizerForm 
              config={sharedConfig}
              onConfigChange={handleConfigChange}
              onGenerateClick={() => {
                handleScrollToSection("servicios-seccion");
              }}
            />
          </section>

          <section id="servicios-seccion" className="py-8">
            <ServicesVisualizer 
              config={sharedConfig}
              onConfigChange={handleConfigChange}
            />
          </section>

          <section id="visualizador-seccion" className="py-8 space-y-12">
            <VisualWorkspace 
              config={sharedConfig} 
              onConfigChange={handleConfigChange} 
            />

            {/* Moodboard container */}
            <section className="py-16 px-6 sm:px-9 bg-white rounded-2xl border border-brand-beige shadow-xs text-left max-w-7xl mx-auto">
              <div className="max-w-5xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-2">
                    Coherencia Cromática de tu Evento
                  </span>
                  <h2 className="text-2.5xl font-serif-elegant font-bold text-brand-brown tracking-tight">
                    Tu Moodboard de Inspiración Coherente
                  </h2>
                  <div className="w-12 h-0.5 bg-brand-gold mx-auto my-3"></div>
                  <p className="text-xs text-brand-gray leading-relaxed">
                    Cada propuesta se unifica rigurosamente en un moodboard digital. De esta forma, evaluás ya si la vajilla con logotipo rima cromáticamente.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 01</span>
                      <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Esquema del Concepto</h4>
                      <p className="text-[11.5px] text-brand-gray mb-4 font-normal">La armonía cromática predetermina los linos, follaje silvestre secados e iluminación dimerizada.</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-brand-beige space-y-2">
                      <span className="block text-[9px] font-bold text-brand-brown uppercase">Paleta:</span>
                      <div className="flex items-center space-x-2">
                        {sharedConfig.colors.map((cHex, i) => (
                          <div key={i} className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full border border-black/10 shadow-xs" style={{ backgroundColor: cHex }}></div>
                            <span className="text-[8px] font-mono text-brand-gray mt-1">{cHex}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 02</span>
                      <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Vajilla de Autor</h4>
                      <p className="text-[11.5px] text-brand-gray mb-4 font-normal">Niveladora indiscutible del estilismo sobre mesas principales de postres y recepciones calientes.</p>
                    </div>
                    <div className="p-3 bg-white rounded-lg border border-brand-beige flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full border border-brand-gold flex items-center justify-center font-bold text-[9px] bg-white text-brand-brown text-center uppercase" style={{ backgroundColor: sharedConfig.colors[0] }}>
                        <span>{sharedConfig.hostName.slice(0, 4)}</span>
                      </div>
                      <div className="text-left leading-none">
                        <span className="block text-[8px] font-bold text-brand-terracotta uppercase">Vajilla</span>
                        <span className="block text-[11px] font-bold text-brand-brown mt-0.5">Línea personalizada</span>
                        <span className="block text-[10px] text-brand-gray mt-0.5">Biodegradable</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-brand-bg p-5 rounded-xl border border-brand-beige flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-brand-terracotta tracking-wider">Módulo 03</span>
                      <h4 className="text-base font-serif-elegant font-bold text-brand-brown mt-0.5 mb-2">Sugerencia Gastronómica</h4>
                      <p className="text-[11.5px] text-brand-gray mb-4 font-normal">Garantizamos una estética unificada. Alimentos decorados con linos idénticos.</p>
                    </div>
                    <div className="p-3.5 bg-white rounded-lg border border-brand-beige text-xs text-brand-brown/95 font-medium leading-relaxed italic">
                      "{activeThemeMeta.comidaPreset || "Cookies de lino, macarons pintados con oro comestible y picada fina de autor."}"
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </section>

          <section id="presupuesto-seccion" className="py-8 space-y-12 block">
            <BudgetCalculator 
              config={sharedConfig}
              onConfigChange={handleConfigChange}
            />
            <SupplierMarketplace />
            <PaymentModule 
              config={sharedConfig}
              isPaid={isEventPaid}
              onPaymentSuccess={() => setIsEventPaid(true)}
              onNavigateToInvitations={() => handleScrollToSection("invitaciones-seccion")}
            />
          </section>

          <section id="invitaciones-seccion" className="py-8">
            {isEventPaid ? (
              <InvitationsSimulator 
                config={sharedConfig} 
                onConfigChange={handleConfigChange} 
              />
            ) : (
              <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-2xl border border-brand-beige border-dashed text-center space-y-4 shadow-sm animate-fade-in">
                <div className="w-16 h-16 bg-red-50 text-brand-terracotta border border-red-200 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-pulse">
                  🔒
                </div>
                <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                  Paso Bloqueado: Invitación Digital
                </h3>
                <p className="text-xs text-brand-gray max-w-md mx-auto leading-relaxed">
                  Para poder personalizar y descargar la invitación de WhatsApp, primero debés completar el pago del evento haciendo clic en <strong className="text-brand-terracotta">"Abonar evento"</strong> en la sección anterior de Presupuesto.
                </p>
                <button
                  onClick={() => {
                    const el = document.getElementById("seccion-pago-lock");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="px-6 py-2.5 bg-brand-brown hover:bg-brand-terracotta text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-3xs"
                >
                  Ir a Abonar Evento 💳
                </button>
              </div>
            )}
          </section>

          {/* 12. SECCIÓN DE EJEMPLOS DE EVENTOS (PRESETS CASES) */}
          <section id="ejemplos-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-brand-beige">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
                  Casos Reales Hechos Realidad
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight font-sans">
                  Inspirate con Ejemplos Coordinados
                </h2>
                <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
                <p className="text-sm text-brand-gray leading-relaxed">
                  Analizá cómo combinan las paletas de color, vajillas temáticas y comida en estos cuatro casos emblemáticos resueltos de forma coherente.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRESETS.map((item, idx) => (
                  <div 
                    key={idx}
                    className="bg-[#FAF9FF] p-6 rounded-2xl border border-brand-beige/80 scroll-p-2 text-left flex flex-col justify-between animate-fade-in"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest font-bold">Concepto #{idx + 1}</span>
                      </div>
                      
                      {item.image && (
                        <div className="w-full h-40 rounded-xl overflow-hidden shadow-xs border border-brand-beige/30 relative group bg-brand-beige/10">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      <h4 className="text-base font-serif-elegant font-bold text-brand-brown leading-tight font-sans">
                        {item.title}
                      </h4>
                      
                      <div className="flex items-center space-x-1 border-y border-brand-beige/40 py-2">
                        {item.palette.map((palHex, pIdx) => (
                          <div 
                            key={pIdx}
                            className="w-4 h-4 rounded-full border border-black/10 shadow-xs"
                            style={{ backgroundColor: palHex }}
                          />
                        ))}
                        <span className="text-[9px] font-mono text-brand-gray ml-2">{item.colorsLabel}</span>
                      </div>

                      <div className="space-y-2.5 text-[11px] text-brand-gray">
                        <div>
                          <strong className="text-brand-brown uppercase text-[9px] block">Ambientación:</strong>
                          <p className="leading-tight">{item.decor}</p>
                        </div>
                        <div>
                          <strong className="text-brand-brown uppercase text-[9px] block">Catering:</strong>
                          <p className="leading-tight">{item.food}</p>
                        </div>
                        <div>
                          <strong className="text-brand-brown uppercase text-[9px] block">Actividad sugerida:</strong>
                          <p className="leading-tight">{item.activity}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-brand-beige/40">
                      <button
                        onClick={() => {
                          const mappedTheme = item.title.includes("Flores") ? "Flores Silvestres Boho" : item.title.includes("adulto") ? "Casino Night Royale" : item.title.includes("shower") ? "Spa Day Premium" : "Harry Potter Magic";
                          setSharedConfig({
                            ...sharedConfig,
                            theme: mappedTheme,
                            colors: item.palette,
                            guestsCount: item.title.includes("Flores") ? 25 : item.title.includes("adulto") ? 40 : 20
                          });
                          handleScrollToSection("creador-seccion");
                        }}
                        className="w-full py-1.5 bg-white text-brand-brown hover:bg-brand-brown hover:text-white border border-brand-beige rounded text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                      >
                        Usar este concepto
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>
      )}

      {/* 13. SECCIÓN "POR QUÉ ELEGIRNOS"  */}
      <section id="ventajas-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Col - 5 cols */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-1">
                La Diferencia Premium
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight leading-tighter">
                ¿Por Qué Elegir Eventify?
              </h2>
              <div className="w-16 h-0.5 bg-brand-gold"></div>
              <p className="text-sm text-brand-gray leading-relaxed">
                Fundamos la plataforma bajo la premisa de simplificar la logística sin sacrificar ni un ápice de sofisticación visual. No creemos en el cotillón plástico convencional, apostamos por linos nobles, papelería de autor y comida orgánica de primer nivel.
              </p>
              
              <div className="bg-white p-4 rounded-xl border border-brand-beige text-xs text-brand-brown flex items-center space-x-3 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
                <span>Garantía de reintegro en reservas de proveedores por cancelación justificada climática.</span>
              </div>
            </div>

            {/* Right Col - 7 cols (Grid of benefits) */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: Hourglass,
                    title: "Ahorro de Tiempo de Gestión",
                    desc: "Resolvés pastelería, catering, vajilla personalizada grabada y recreación en un solo proceso consolidado en minutos."
                  },
                  {
                    icon: Layers,
                    title: "Pre-visualización Garantizada",
                    desc: "Testeás cómo combinan las paletas de color con el render en 3D del espacio antes de realizar anticipos."
                  },
                  {
                    icon: Palette,
                    title: "Vajilla & Papelería Reciclable",
                    desc: "Diseñás platos de alta densidad biológicos grabados con monogramas térmicos rústicos."
                  },
                  {
                    icon: UserCheck,
                    title: "Prestigio de Proveedores",
                    desc: "Solamente habilitamos a profesionales auditados con seguros, trayectoria legal y sólida reputación."
                  }
                ].map((b, i) => {
                  const IconComp = b.icon;
                  return (
                    <div key={i} className="bg-white p-6 rounded-xl border border-brand-beige shadow-xs hover:shadow transition-shadow text-left flex flex-col justify-between space-y-3">
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-full bg-brand-beige/50 flex items-center justify-center text-brand-terracotta">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-brand-brown">{b.title}</h4>
                        <p className="text-xs text-brand-gray leading-relaxed">{b.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Standalone Dashboard Button beautifully placed outside the cards */}
              <div className="pt-2 flex justify-start">
                <a
                  href="https://docs.google.com/spreadsheets/d/1b8hMTOK0KjBP1QvMIlMb-0vGxm4Lm33rexDR3opFEas/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2.5 px-6 py-3.5 bg-brand-brown hover:bg-brand-brown/90 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4 text-brand-gold" />
                  <span>Dashboard</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-gold opacity-80" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 14. FOOTER */}
      <footer className="bg-brand-brown text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-brand-gold/25 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10 pb-12 mb-12">
            
            {/* Branding Column - 5 cols */}
            <div className="md:col-span-5 space-y-4 text-left">
              <div className="flex items-center space-x-2 select-none mb-2">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black">
                  <span className="font-serif text-base font-bold italic lowercase -mt-0.5">e</span>
                </div>
                <span className="text-2xl font-serif font-black tracking-tight text-white lowercase">
                  eventify
                </span>
              </div>
              <p className="text-xs text-brand-nude/80 max-w-sm leading-relaxed">
                La plataforma de diseño de eventos que unifica vajilla, comida de autor, decoración escenográfica y contacto fluido con proveedores certificados de tu zona.
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gold">Contactanos:</span>
                <a
                  href="https://wa.me/5491132468721"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white font-mono rounded text-[10px] tracking-wide cursor-pointer inline-block"
                >
                  Whatsapp +54 9 11 3246 8721
                </a>
              </div>
            </div>

            {/* Quick links Column - 3 cols */}
            <div className="md:col-span-3 text-left space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold">Navegación</h4>
              <ul className="space-y-2 text-xs text-brand-beige/75">
                <li><button onClick={() => handleScrollToSection("inicio")} className="hover:text-white hover:underline transition-colors cursor-pointer">Inicio</button></li>
                <li><button onClick={() => handleScrollToSection("como-funcionamiento")} className="hover:text-white hover:underline transition-colors cursor-pointer">Cómo funciona</button></li>
                <li><button onClick={() => handleScrollToSection("creador-seccion")} className="hover:text-white hover:underline transition-colors cursor-pointer">Creador</button></li>
                <li><button onClick={() => handleScrollToSection("servicios-seccion")} className="hover:text-white hover:underline transition-colors cursor-pointer">Servicios</button></li>
                <li><button onClick={() => handleScrollToSection("visualizador-seccion")} className="hover:text-white hover:underline transition-colors cursor-pointer">Visualizador</button></li>
              </ul>
            </div>

            {/* Newsletter Column - 4 cols */}
            <div className="md:col-span-4 text-left space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-gold font-sans">Inspiración Semanal</h4>
              <p className="text-xs text-brand-beige/70">
                Suscribite a nuestro newsletter de autor. Recibí ideas sobrias de paletas cromáticas y montajes de mesas.
              </p>
              
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("¡Suscrito con éxito! Recibirás nuestras ideas semanales.");
                }} 
                className="flex items-stretch gap-1.5"
              >
                <input 
                  type="email" 
                  required 
                  placeholder="tu@correo.com" 
                  className="bg-white/10 text-xs px-3 py-2 text-white border border-white/20 rounded focus:outline-none focus:border-brand-gold flex-1"
                />
                <button 
                  type="submit" 
                  className="bg-brand-gold hover:bg-white hover:text-brand-brown text-brand-brown font-semibold text-[10px] uppercase tracking-wider px-4 rounded cursor-pointer"
                >
                  Unirme
                </button>
              </form>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-beige/50">
            <p>© 2026 Eventify S.R.L. Todos los derechos reservados.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0 font-mono">
              <a href="#inicio" className="hover:text-white">Legales</a>
              <a href="#inicio" className="hover:text-white">Políticas de Cookies</a>
              <a href="#inicio" className="hover:text-white">Licencia Compostable ISO</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
