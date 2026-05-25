import React, { useState, useEffect } from "react";
import { EventConfigInput, EventType, EventLocation, BudgetTier, EventStyle, EventTheme } from "./types";
import { THEMES_INFO, BRAND_COLORS } from "./data";
import { Sparkles, Users, Palette, ShieldAlert, Check, HelpCircle, FileText, Share2, ClipboardCheck, MapPin, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const DEFAULT_FALLBACKS = [
  { id: "f1", urls: { small: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400" }, alt_description: "Decoración Silvestre" },
  { id: "f2", urls: { small: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=400" }, alt_description: "Mesa Elegante" },
  { id: "f3", urls: { small: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400" }, alt_description: "Pastelería Fina" },
  { id: "f4", urls: { small: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400" }, alt_description: "Catering Gourmet" },
  { id: "f5", urls: { small: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400" }, alt_description: "DJ y Música" },
  { id: "f6", urls: { small: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400" }, alt_description: "Glitter Bar" }
];

interface CustomizerFormProps {
  config: EventConfigInput;
  onConfigChange: (config: EventConfigInput) => void;
  onGenerateClick: (config: EventConfigInput) => void;
}

export default function CustomizerForm({ config, onConfigChange, onGenerateClick }: CustomizerFormProps) {
  // Local state for interactive form fields
  const colorInputRef = React.useRef<HTMLInputElement>(null);
  const [eventType, setEventType] = useState<EventType>(config?.eventType || "Cumpleaños Infantil");
  const [hostName, setHostName] = useState<string>(config?.hostName || "Sofía");
  const [hostAge, setHostAge] = useState<string>(config?.hostAge || "5");
  const [guestsCount, setGuestsCount] = useState<number>(config?.guestsCount || 25);
  const [location, setLocation] = useState<EventLocation>(config?.location || "Jardín o Quinta");
  const [eventZone, setEventZone] = useState<string>(config?.eventZone || "CABA");
  const [budgetTier, setBudgetTier] = useState<BudgetTier>(config?.budgetTier || "Medio");
  const [style, setStyle] = useState<EventStyle>(config?.style || "Temático");
  const [theme, setTheme] = useState<string>(config?.theme || "");
  const [customThemeName, setCustomThemeName] = useState<string>("");
  const [selectedColors, setSelectedColors] = useState<string[]>(config?.colors || ["#D8B7A3", "#C8A86B", "#FAF7F2"]);
  const [dietary, setDietary] = useState<string>(config?.dietaryRestrictions || "Sin Restricciones");
  const [includeActivities, setIncludeActivities] = useState<boolean>(config?.includeActivities ?? true);
  const [activitiesNote, setActivitiesNote] = useState<string>(config?.activitiesNote || "Necesita animador principal");
  const [vajillaEnabled, setVajillaEnabled] = useState<boolean>(config?.vajillaEnabled ?? true);
  const [vajillaWithCups, setVajillaWithCups] = useState<boolean>(config?.vajillaWithCups ?? true);
  const [showCelebrationNotification, setShowCelebrationNotification] = useState(false);
  const [showAddCustom, setShowAddCustom] = useState(false);
  const [imagenes, setImagenes] = useState<any[]>(DEFAULT_FALLBACKS);
  const [busqueda, setBusqueda] = useState("");
  const [customColorInput, setCustomColorInput] = useState("#92C1E9");
  
  // Custom date & calendar interactive states
  const [eventDate, setEventDate] = useState<string>(config?.eventDate || "2026-06-15");
  const [showCalendar, setShowCalendar] = useState<boolean>(false);
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(5); // 0-indexed (5 for June)

  const monthsNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleDateChange = (newDate: string) => {
    setEventDate(newDate);
    if (config) {
      onConfigChange({
        ...config,
        eventDate: newDate
      });
    }
  };

  // Synchronize dynamic values from global config when it changes
  useEffect(() => {
    if (config) {
      setEventType(config.eventType);
      setHostName(config.hostName);
      setHostAge(config.hostAge);
      setGuestsCount(config.guestsCount);
      setLocation(config.location);
      setEventZone(config.eventZone || "CABA");
      setBudgetTier(config.budgetTier);
      setStyle(config.style);
      setTheme(config.theme);
      setSelectedColors(config.colors);
      setDietary(config.dietaryRestrictions);
      setIncludeActivities(config.includeActivities);
      setActivitiesNote(config.activitiesNote || "Necesita animador principal");
      setVajillaEnabled(config.vajillaEnabled ?? true);
      setVajillaWithCups(config.vajillaWithCups ?? true);
      if (config.eventDate) {
        setEventDate(config.eventDate);
        const parsedDate = new Date(config.eventDate + "T12:00:00");
        if (!isNaN(parsedDate.getTime())) {
          setCurrentYear(parsedDate.getFullYear());
          setCurrentMonth(parsedDate.getMonth());
        }
      }
    }
  }, [config]);

  // Suggested proposal state
  const [currentProposal, setCurrentProposal] = useState({
    title: "Cumpleaños infantil · 5 años · Flores del Bosque",
    palette: ["#D8B7A3", "#C8A86B", "#FAF7F2"],
    ambientDescription: "Ambientación sofisticada de estilo silvestre, flores de estación sobre mantas de lino, vajilla de cerámica rústica e iluminación artística.",
    cateringProposal: "Macarons de lavanda, cookies rústicas con pétalos de flores silvestres comestibles, jugos de estación y tartas frutales.",
    activitiesProposal: "Taller para crear coronitas florales naturales guiado por animadora especializada vestida en traje de lino bordado.",
    guestSizeQuote: "Adaptado a 25 invitados en Jardín o Quinta."
  });

  const eventTypes: EventType[] = [
    "Cumpleaños Infantil",
    "Cumpleaños Adulto",
    "Baby Shower",
    "Bautismo",
    "Comunión",
    "Casamiento Íntimo",
    "Cena Temática",
    "Evento Corporativo",
    "Aniversario",
    "Despedida",
    "Fiesta Sorpresa"
  ];

  const locations: EventLocation[] = [
    "Casa o Depto",
    "Jardín o Quinta",
    "Salón de Eventos",
    "Terraza",
    "Club",
    "Restaurante",
    "Instalación de la Empresa"
  ];

  const budgetTiers: BudgetTier[] = ["Bajo", "Medio", "Alto", "Premium"];
  
  const styles: EventStyle[] = [
    "Elegante",
    "Moderno",
    "Minimalista",
    "Divertido",
    "Temático",
    "Glam",
    "Natural",
    "Vintage"
  ];

  // Colors picker toggle handler
  const handleColorToggle = (hex: string) => {
    let nextColors = selectedColors;
    if (selectedColors.includes(hex)) {
      if (selectedColors.length > 1) {
        nextColors = selectedColors.filter(c => c !== hex);
      }
    } else {
      if (selectedColors.length < 6) {
        nextColors = [...selectedColors, hex];
      } else {
        // Swap first item to keep max at 6
        nextColors = [...selectedColors.slice(1), hex];
      }
    }
    setSelectedColors(nextColors);
    if (config) {
      onConfigChange({
        ...config,
        colors: nextColors
      });
    }
  };

  // Synchronize dynamic proposal preview
  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const selectedThemeMeta = THEMES_INFO.find(t => t.value.toLowerCase() === theme.toLowerCase()) || THEMES_INFO[10];
    
    const configData: EventConfigInput = {
      ...config,
      eventType,
      hostName,
      hostAge,
      guestsCount,
      location,
      eventZone,
      budgetTier,
      style,
      theme: theme || "Temática Personalizada",
      customThemeName: THEMES_INFO.some(t => t.value.toLowerCase() === theme.toLowerCase()) ? undefined : theme,
      colors: selectedColors,
      dietaryRestrictions: dietary,
      includeActivities,
      activitiesNote,
      vajillaEnabled,
      vajillaWithCups,
      eventDate
    };

    // Calculate interactive proposal recommendations
    const titleText = `${eventType} ${hostName ? `· Homenajeado/a: ${hostName}` : ""} ${hostAge ? `(${hostAge} años)` : ""} · ${theme || "Temática Personalizada"}`;
    
    setCurrentProposal({
      title: titleText,
      palette: selectedColors,
      ambientDescription: selectedThemeMeta.decorPreset,
      cateringProposal: selectedThemeMeta.comidaPreset,
      activitiesProposal: includeActivities 
        ? `${activitiesNote ? `${activitiesNote}. ` : ""}Sugerimos actividades temáticas combinando talleres creativos de bajo impacto auditivo, ideales para consolidar el estilo ${style}.`
        : "Recomendado mantener recepción libre de ruidos, enfocándose en música ambiental de fondo seleccionada.",
      guestSizeQuote: `Adaptado a la medida de ${guestsCount} invitados con presupuesto ${budgetTier} en un espacio de tipo ${location} en la zona de ${eventZone}.`
    });

    onConfigChange(configData);
    onGenerateClick(configData);

    // Briefly trigger visual sparkle feedback
    setShowCelebrationNotification(true);
    setTimeout(() => setShowCelebrationNotification(false), 3000);
  };

  // Trigger initial blueprint generation
  useEffect(() => {
    const selectedThemeMeta = THEMES_INFO.find(t => t.value.toLowerCase() === theme.toLowerCase());
    if (selectedThemeMeta) {
      setSelectedColors(selectedThemeMeta.colors);
    }
  }, [theme]);

  const buscarImagenes = async () => {
    const apiKey = import.meta.env.VITE_UNSPLASH_KEY || 
                   import.meta.env.VITE_UNSPLASH_API_KEY || 
                   (import.meta.env as any).vite_unsplash_api_key;

    if (!apiKey) {
      console.warn("Unsplash API Key not configured. Using high-quality curated fallbacks.");
      if (busqueda && busqueda.trim()) {
        const query = busqueda.toLowerCase().trim();
        const filtered = DEFAULT_FALLBACKS.filter(f => 
          f.alt_description.toLowerCase().includes(query)
        );
        setImagenes(filtered.length > 0 ? filtered : DEFAULT_FALLBACKS);
      } else {
        setImagenes(DEFAULT_FALLBACKS);
      }
      return;
    }

    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(busqueda || "party")}&per_page=6&client_id=${apiKey}`
      );
      
      if (!response.ok) {
        throw new Error(`Unsplash request failed with status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data && data.results && Array.isArray(data.results)) {
        setImagenes(data.results);
      } else {
        setImagenes(DEFAULT_FALLBACKS);
      }
    } catch (error) {
      console.error("Unsplash search failed, using local design inspirations:", error);
      setImagenes(DEFAULT_FALLBACKS);
    }
  };



  return (
    <section id="creador-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-bg relative overflow-hidden">
      
      {/* Dynamic Alert Banner */}
      {showCelebrationNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-brown text-white px-6 py-4 rounded-lg shadow-xl border border-brand-gold flex items-center space-x-3 animate-bounce">
          <Sparkles className="text-brand-gold w-5 h-5" />
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase">Propuesta Generada</p>
            <p className="text-[11px] text-brand-beige">El visualizador y presupuesto han sido actualizados.</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
            Algoritmo de Diseño de Eventos
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Diseñá tu Propuesta en Minutos
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-sm text-brand-gray leading-relaxed">
            Completá nuestro curado configurador estético. Nuestro motor inteligente sincroniza de inmediato la vajilla sugerida, el menú gastronómico óptimo y proyecta el presupuesto detallado.
          </p>
          <div className="mt-8 flex flex-col gap-4">

            <input
              type="text"
              placeholder="Buscar temática"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full p-4 rounded-xl border"
            />

              <button
                onClick={buscarImagenes}
                className="bg-black text-white p-4 rounded-xl cursor-pointer hover:bg-black/80 transition-colors"
              >
              Buscar inspiración
            </button>

          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">

            {imagenes.map((img: any) => (

              <img
                key={img.id}
                src={img.urls?.small || ""}
                alt={img.alt_description || "Inspiración del evento"}
                className="rounded-2xl w-full h-48 object-cover"
              />

            ))}

          </div>

          </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form Side - spanning 12 cols now centered for pristine visual balance */}
          <div className="lg:col-span-12 max-w-4xl mx-auto w-full bg-white p-6 sm:p-9 rounded-2xl border border-brand-beige/80 shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-brand-bg pb-3">
              <h3 className="text-lg font-serif-elegant font-bold text-brand-brown flex items-center space-x-2">
                <ClipboardCheck className="text-brand-terracotta w-5 h-5 animate-pulse" />
                <span>Criterio de Celebración</span>
              </h3>
              <span className="bg-brand-brown text-white text-[9px] font-mono font-bold tracking-widest px-2.5 py-1 rounded">
                PASO 1
              </span>
            </div>

            <form onSubmit={handleGenerate} className="space-y-6">
              
              {/* Slider Guests count - ASKED FIRST AND UNDERSTANDABLE */}
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 shadow-3xs">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown">
                    1. ¿Cuántos invitados vas a tener? (Comenzá por acá)
                  </label>
                  <span className="px-2.5 py-0.5 bg-blue-600 text-white text-xs font-extrabold rounded-full flex items-center space-x-1 shadow-2xs animate-pulse">
                    <Users className="w-3 h-3 text-white" />
                    <span>{guestsCount} personas</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="300"
                  step="5"
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                  className="w-full accent-blue-600 h-1.5 bg-brand-beige rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-brand-gray font-semibold mt-1">
                  <span>Intimo (5)</span>
                  <span>Mediano (150)</span>
                  <span>Grande (300+)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Event Type */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2">
                    Tipo de Evento
                  </label>
                  <select
                     value={eventType}
                     onChange={(e) => setEventType(e.target.value as EventType)}
                     className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors font-medium"
                  >
                    {eventTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2 flex items-center justify-between">
                    <span>Nombre del Homenajeado/a</span>
                  </label>
                  <input
                    type="text"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    placeholder="Ej. Sofía, Bautista..."
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors font-semibold"
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2 flex items-center justify-between">
                    <span>Edad Homenajeado/a</span>
                    <span className="text-[10px] text-brand-gray font-normal">(opcional)</span>
                  </label>
                  <input
                    type="text"
                    value={hostAge}
                    onChange={(e) => setHostAge(e.target.value)}
                    placeholder="Ej. de 1 a 100"
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Location */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2">
                    Lugar / Entorno
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value as EventLocation)}
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors font-medium"
                  >
                    {locations.map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                {/* Zona del Evento */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
                    <span>Zona del Evento</span>
                  </label>
                  <select
                    value={eventZone}
                    onChange={(e) => {
                      const mz = e.target.value;
                      setEventZone(mz);
                      if (config) {
                        onConfigChange({
                          ...config,
                          eventZone: mz
                        });
                      }
                    }}
                    className="w-full bg-brand-bg border border-brand-gold/60 text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors font-semibold"
                  >
                    <option value="CABA">CABA</option>
                    <option value="Zona Norte">Zona Norte</option>
                    <option value="Zona Oeste">Zona Oeste</option>
                    <option value="Zona Sur">Zona Sur</option>
                    <option value="Tigre / Pilar / Escobar">Tigre / Pilar / Escobar</option>
                    <option value="GBA">GBA entero</option>
                  </select>
                  <span className="text-[9px] text-brand-terracotta/95 mt-1 block leading-tight font-medium">
                    ¡Conecta con caterings y DJs reales de esta zona!
                  </span>
                </div>

                {/* Budget Tier */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2">
                    Presupuesto Estimado
                  </label>
                  <div className="grid grid-cols-4 gap-1.5 bg-brand-bg p-1 rounded border border-brand-beige">
                    {budgetTiers.map(tier => (
                      <button
                        type="button"
                        key={tier}
                        onClick={() => setBudgetTier(tier)}
                        className={`py-2 text-[10px] uppercase tracking-wider font-bold rounded transition-all cursor-pointer ${
                          budgetTier === tier
                            ? "bg-brand-brown text-white shadow-sm"
                            : "text-brand-brown/70 hover:bg-brand-beige/30"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* INTERACTIVE EVENT DATE & CALENDAR SELECTOR */}
              <div className="bg-brand-bg/40 p-5 rounded-xl border border-brand-beige/80 relative">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-brown flex items-center space-x-1.5 mb-1">
                      <Calendar className="w-4 h-4 text-brand-terracotta" />
                      <span>¿Cuándo es tu Evento? (Elegí la Fecha)</span>
                    </label>
                    <p className="text-xs text-brand-gray">
                      Hacé clic para desplegar o configurar mediante el calendario interactivo.
                    </p>
                  </div>
                  
                  {/* Interactive Button that toggles Calendar */}
                  <button
                    type="button"
                    onClick={() => setShowCalendar(!showCalendar)}
                    className="inline-flex items-center space-x-2.5 px-4 py-2.5 bg-white border border-brand-beige hover:border-brand-terracotta text-brand-brown text-xs font-bold rounded-lg transition-all shadow-3xs cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-brand-gold" />
                    <span className="font-mono text-brand-brown underline decoration-brand-gold decoration-2">
                      {(() => {
                        const d = new Date(eventDate + "T12:00:00");
                        if (isNaN(d.getTime())) return eventDate;
                        // Format beautifully in Spanish: "Sáb, 15 de Jun de 2026"
                        const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
                        const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
                        return `${days[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
                      })()}
                    </span>
                    {showCalendar ? (
                      <span className="text-[10px] bg-brand-brown text-white py-0.5 px-1.5 rounded">Cerrar ✕</span>
                    ) : (
                      <span className="text-[10px] bg-brand-beige text-brand-brown py-0.5 px-1.5 rounded font-extrabold animate-pulse">Elegir 🗓️</span>
                    )}
                  </button>
                </div>

                {/* DYNAMIC INTERACTIVE CALENDAR CONTAINER */}
                {showCalendar && (
                  <div className="mt-4 p-4 bg-white rounded-xl border border-[1px] border-brand-beige/80 shadow-md animate-fade-in relative z-20 max-w-sm mx-auto sm:mr-0">
                    
                    {/* Month / Year header navigation */}
                    <div className="flex items-center justify-between mb-4 border-b border-brand-bg pb-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (currentMonth === 0) {
                            setCurrentMonth(11);
                            setCurrentYear(currentYear - 1);
                          } else {
                            setCurrentMonth(currentMonth - 1);
                          }
                        }}
                        className="p-1.5 rounded hover:bg-brand-bg text-brand-brown max-h-8 max-w-8 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-brown font-mono">
                        {monthsNames[currentMonth]} {currentYear}
                      </span>
                      
                      <button
                        type="button"
                        onClick={() => {
                          if (currentMonth === 11) {
                            setCurrentMonth(0);
                            setCurrentYear(currentYear + 1);
                          } else {
                            setCurrentMonth(currentMonth + 1);
                          }
                        }}
                        className="p-1.5 rounded hover:bg-brand-bg text-brand-brown max-h-8 max-w-8 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Week Days list */}
                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-wider text-brand-gray mb-2 font-mono">
                      <span>D</span>
                      <span>L</span>
                      <span>M</span>
                      <span>M</span>
                      <span>J</span>
                      <span>V</span>
                      <span>S</span>
                    </div>

                    {/* Days grid layout */}
                    <div className="grid grid-cols-7 gap-1 text-center text-xs">
                      {/* Empty slots leading to first day of the month */}
                      {Array.from({ length: getFirstDayOfMonth(currentYear, currentMonth) }).map((_, idx) => (
                        <div key={`empty-${idx}`} className="py-1 text-brand-beige/50 font-mono"></div>
                      ))}

                      {/* Day buttons */}
                      {Array.from({ length: getDaysInMonth(currentYear, currentMonth) }).map((_, idx) => {
                        const dayNum = idx + 1;
                        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
                        const isSelected = eventDate === dateStr;
                        
                        return (
                          <button
                            type="button"
                            key={`day-${dayNum}`}
                            onClick={() => {
                              handleDateChange(dateStr);
                              setShowCalendar(false); // Close on selection for quick utility
                            }}
                            className={`py-1.5 rounded-md font-mono transition-all text-xs cursor-pointer ${
                              isSelected
                                ? "bg-brand-terracotta text-white font-bold scale-105 shadow-3xs"
                                : "text-brand-brown hover:bg-brand-beige/40 hover:text-brand-terracotta"
                            }`}
                          >
                            {dayNum}
                          </button>
                        );
                      })}
                    </div>

                    {/* Select manual option input as backup */}
                    <div className="mt-3.5 pt-3 border-t border-brand-bg flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold text-brand-gray uppercase tracking-wider">Manual:</span>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val) {
                            handleDateChange(val);
                          }
                        }}
                        className="bg-brand-bg border border-brand-beige text-[11px] text-brand-brown py-1 px-2.5 rounded focus:outline-none"
                      />
                    </div>

                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Style */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2">
                    Estilo Visual
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value as EventStyle)}
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors"
                  >
                    {styles.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Theme Selector (Custom text entry + Smart suggestions below) */}
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2 flex items-center justify-between">
                    <span>Temática de la Fiesta</span>
                    <span className="text-[10px] text-brand-terracotta font-mono font-bold uppercase">¡Escribí la tuya!</span>
                  </label>
                  
                  <div className="relative">
                    <input
                      type="text"
                      value={theme}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTheme(val);
                        setCustomThemeName(val);
                      }}
                      placeholder="Escribí tu temática (Ej: Safari, Globos, Astronautas...)"
                      className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 pr-10 focus:outline-none focus:border-brand-terracotta transition-colors font-semibold shadow-xs"
                    />
                    <Sparkles className="absolute right-3 top-3 w-4 h-4 text-brand-terracotta/60 animate-pulse pointer-events-none" />
                  </div>

                  {/* Smart Suggestions under input box */}
                  <div className="mt-2 space-y-1">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-gray">
                      Sugerencias de temática (haz clic para aplicar):
                    </span>
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-brand-bg/50 rounded border border-brand-beige">
                      {THEMES_INFO.filter(t => t.value !== "Temática Personalizada").map((t) => {
                        const isMatch = t.label.toLowerCase().includes(theme.toLowerCase()) || theme === "";
                        const isActive = theme.toLowerCase() === t.value.toLowerCase();
                        if (!isMatch) return null;
                        return (
                          <button
                            type="button"
                            key={t.value}
                            onClick={() => {
                              setTheme(t.value);
                              setCustomThemeName("");
                              setSelectedColors(t.colors);
                            }}
                            className={`px-2.5 py-1 text-[10px] rounded transition-all flex items-center space-x-1 border cursor-pointer ${
                              isActive
                                ? "bg-brand-brown text-white border-brand-brown shadow-xs"
                                : "bg-white text-brand-brown border-brand-beige hover:border-brand-terracotta hover:bg-brand-beige/35 font-medium"
                            }`}
                          >
                            <span>✦</span>
                            <span>{t.label}</span>
                          </button>
                        );
                      })}
                      
                      {THEMES_INFO.filter(t => t.value !== "Temática Personalizada" && t.label.toLowerCase().includes(theme.toLowerCase())).length === 0 && (
                        <span className="text-[10px] text-brand-gray/80 py-0.5 px-1 italic">
                          ¿No listado? Presiona "Crear mi evento" para diseñar tu temática personalizada "{theme}".
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Color Harmony Pickers */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown flex items-center space-x-1.5">
                    <Palette className="w-4 h-4 text-brand-gold" />
                    <span>Armonía de Colores Preferidos (Elegí hasta 6)</span>
                  </label>
                  <span className="text-[10px] text-brand-gray italic">Sección interactiva</span>
                </div>

                {/* Live selected colors dashboard */}
                <div className="flex items-center flex-wrap gap-2 mb-4 bg-brand-bg/40 p-2.5 rounded-lg border border-brand-beige">
                  <span className="text-[9px] font-bold text-brand-gray uppercase tracking-wider">Tu Paleta Activa:</span>
                  
                  {/* Invisible color input triggered by clicking the + button */}
                  <input
                    type="color"
                    ref={colorInputRef}
                    className="sr-only hidden"
                    onChange={(e) => {
                      const newColor = e.target.value.toUpperCase();
                      if (newColor && !selectedColors.includes(newColor)) {
                        let nextColors;
                        if (selectedColors.length < 6) {
                          nextColors = [...selectedColors, newColor];
                        } else {
                          nextColors = [...selectedColors.slice(1), newColor];
                        }
                        setSelectedColors(nextColors);
                        if (config) {
                          onConfigChange({
                            ...config,
                            colors: nextColors
                          });
                        }
                      }
                    }}
                  />

                  {selectedColors.length === 0 ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-brand-gray italic">Ningún color seleccionado. ¡Elegí algunos abajo o presiona el botón!</span>
                      <button
                        type="button"
                        onClick={() => colorInputRef.current?.click()}
                        className="inline-flex items-center justify-center bg-brand-terracotta hover:bg-brand-brown text-white font-extrabold text-xs w-6 h-6 rounded-full transition-all cursor-pointer shadow-3xs"
                        title="Agregar color (+)"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 items-center">
                      {selectedColors.map((hex, idx) => (
                        <span 
                          key={idx} 
                          className="inline-flex items-center space-x-1.5 text-[10px] bg-white border border-brand-beige/80 py-1 px-2.5 rounded-full shadow-xs"
                        >
                          <span className="w-2.5 h-2.5 rounded-full border border-black/10" style={{ backgroundColor: hex }}></span>
                          <span className="font-mono text-[9px]">{hex}</span>
                          <button 
                            type="button"
                            onClick={() => {
                              const nextColors = selectedColors.filter(c => c !== hex);
                              setSelectedColors(nextColors);
                              if (config) {
                                onConfigChange({
                                  ...config,
                                  colors: nextColors
                                });
                              }
                            }}
                            className="text-red-500 font-bold hover:text-red-700 ml-1.5 cursor-pointer leading-none text-xs"
                            title="Eliminar color"
                          >
                            ×
                          </button>
                        </span>
                      ))}

                      {/* Explicit Interactive "Plus Space" to select and append any custom color */}
                      <button
                        type="button"
                        onClick={() => colorInputRef.current?.click()}
                        className="inline-flex items-center justify-center bg-brand-terracotta hover:bg-brand-brown text-white font-extrabold text-xs w-6 h-6 rounded-full transition-all cursor-pointer shadow-3xs ml-1"
                        title="Agregar color (+)"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>

                {/* Suggestions and Palette section */}
                {(() => {
                  const currentThemeMeta = THEMES_INFO.find(t => t.value.toLowerCase() === theme.toLowerCase()) || THEMES_INFO.find(t => t.value === "Temática Personalizada");
                  const suggestedColors = currentThemeMeta?.colors || [];

                  return suggestedColors.length > 0 ? (
                    <div className="mb-4 bg-brand-beige/10 p-3 rounded-lg border border-brand-beige/40">
                      <span className="block text-[10px] font-bold text-brand-brown/70 uppercase mb-2">
                        Colores sugeridos para la temática "{theme || "Personalizada"}" (Presiona para alternar):
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {suggestedColors.map((hex) => {
                          const isSelected = selectedColors.includes(hex);
                          return (
                            <button
                              type="button"
                              key={hex}
                              onClick={() => handleColorToggle(hex)}
                              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs transition-all pointer-events-auto cursor-pointer ${
                                isSelected
                                  ? "border-brand-brown bg-brand-beige/30 shadow-xs ring-1 ring-brand-brown"
                                  : "border-brand-beige hover:border-brand-nude bg-white"
                              }`}
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/10 flex items-center justify-center"
                                style={{ backgroundColor: hex }}
                              >
                                {isSelected && (
                                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                                )}
                              </span>
                              <span className="font-mono text-[10px] text-brand-brown font-semibold">{hex}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null;
                })()}

                {/* Predefined colors grid */}
                <span className="block text-[10px] font-bold text-brand-brown/70 uppercase mb-2">
                  Selecciona tonos de la paleta general para combinar:
                </span>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 mb-5">
                  {BRAND_COLORS.map((c) => {
                    const isSelected = selectedColors.includes(c.hex);
                    return (
                      <button
                        type="button"
                        key={c.name}
                        onClick={() => handleColorToggle(c.hex)}
                        className={`p-1.5 rounded border text-left transition-all relative cursor-pointer ${
                          isSelected 
                            ? "border-brand-brown bg-white shadow-xs ring-1 ring-brand-brown" 
                            : "border-brand-beige hover:border-brand-nude bg-brand-bg/50"
                        }`}
                      >
                        <div 
                          className="w-full h-4 rounded mb-1 border border-black/10 flex items-center justify-center"
                          style={{ backgroundColor: c.hex }}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5 text-white drop-shadow mix-blend-difference" />}
                        </div>
                        <p className="text-[8px] font-medium leading-none truncate text-brand-brown text-center">{c.name}</p>
                      </button>
                    );
                  })}
                </div>

              </div>

              {/* Dietary note */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown mb-2 flex items-center space-x-1">
                  <ShieldAlert className="w-4 h-4 text-brand-terracotta/80" />
                  <span>Restricciones Alimentarias / Requerimientos</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
                  {["Sin Restricciones", "Opción Sin TACC", "Vegetariano / Vegano", "Infantil No Picnic"].map(opt => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setDietary(opt)}
                      className={`py-2 text-[10px] rounded border transition-all ${
                        dietary === opt
                          ? "border-brand-terracotta bg-brand-terracotta/5 text-brand-terracotta font-semibold"
                          : "border-brand-beige bg-white text-brand-gray hover:bg-brand-bg"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={dietary === "Sin Restricciones" || dietary === "Opción Sin TACC" || dietary === "Vegetariano / Vegano" || dietary === "Infantil No Picnic" ? "" : dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  placeholder="Otros hábitos o notas (Por ejemplo Kosher, Halal, Alergia al maní...)"
                  className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta transition-colors mt-2"
                />
              </div>

              {/* Entertainment Toggle */}
              <div className="border-t border-brand-beige pt-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand-brown">¿Incluir animación, sonido o actividades?</span>
                    <span className="block text-[11px] text-brand-gray">Asignación de coordinadores de recreación infantil o artistas de adultos</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIncludeActivities(!includeActivities)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      includeActivities ? "bg-brand-terracotta" : "bg-brand-beige"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        includeActivities ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                {includeActivities && (
                  <input
                    type="text"
                    value={activitiesNote}
                    onChange={(e) => setActivitiesNote(e.target.value)}
                    placeholder="Ej: Animadora princesa, DJ vintage, saxofonista o taller..."
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-3 focus:outline-none focus:border-brand-terracotta mt-2"
                  />
                )}
              </div>

              {/* Custom Tableware & Glasses options */}
              <div className="border-t border-brand-beige pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand-brown">¿Incluir Vajilla Ecológica Personalizada?</span>
                    <span className="block text-[11px] text-brand-gray">Platos biodegradables grabados con nombre, edad y estilo del evento</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !vajillaEnabled;
                      setVajillaEnabled(nextVal);
                      onConfigChange({ ...config, vajillaEnabled: nextVal });
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      vajillaEnabled ? "bg-brand-terracotta" : "bg-brand-beige"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        vajillaEnabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {vajillaEnabled && (
                  <div className="flex items-center justify-between bg-brand-bg/50 p-2.5 rounded-lg border border-brand-beige/50 animate-fade-in">
                    <div>
                      <span className="block text-xs font-bold text-brand-brown">Vasos Personalizados</span>
                      <span className="block text-[10px] text-brand-gray">Vasos de polipapel grabados a juego con platos y temática</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const nextVal = !vajillaWithCups;
                        setVajillaWithCups(nextVal);
                        onConfigChange({ ...config, vajillaWithCups: nextVal });
                      }}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        vajillaWithCups ? "bg-blue-600" : "bg-brand-beige"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          vajillaWithCups ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 text-xs font-bold uppercase tracking-widest bg-brand-brown text-brand-bg rounded-lg hover:bg-brand-terracotta hover:text-white transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-brand-gold animate-bounce" />
                <span>Generar propuesta personalizada</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
