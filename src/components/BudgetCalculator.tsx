import React, { useState } from "react";
import { 
  DollarSign, 
  Sparkles, 
  FileText, 
  Utensils, 
  Cake as CakeIcon, 
  Palette, 
  HelpCircle, 
  Users, 
  Coffee, 
  UserCheck, 
  Phone, 
  Check, 
  Info, 
  Heart,
  Send
} from "lucide-react";
import { EventConfigInput } from "./types";
import { CUISINES_DATA, SWEET_TABLE_OPTIONS, SUPPLIERS } from "./data";

interface BudgetCalculatorProps {
  config: EventConfigInput;
}

import React, { useState } from "react";
import { 
  DollarSign, 
  Sparkles, 
  FileText, 
  Utensils, 
  Cake as CakeIcon, 
  Palette, 
  HelpCircle, 
  Users, 
  Coffee, 
  UserCheck, 
  Phone, 
  Check, 
  Info, 
  Heart,
  Send
} from "lucide-react";
import { EventConfigInput } from "./types";
import { CUISINES_DATA, SWEET_TABLE_OPTIONS, SUPPLIERS } from "./data";

export const BUDGET_OPTIONS = {
  catering: [
    { name: "Catering Básico", price: 1900, desc: "Bocaditos simples, pizzetas y empanaditas clásicas" },
    { name: "Brunch de Campo", price: 2400, desc: "Focaccias, tartas, jugos naturales y granola de lino" },
    { name: "Asado Tradicional", price: 2800, desc: "Cortes madurados, achuras rústicas y ensaladas" },
    { name: "Gourmet de Autor", price: 3400, desc: "Cocina premium de estación y presentación artística" },
    { name: "Gala de Lujo VIP", price: 4800, desc: "Menú de 5 pasos exclusivos con servicio VIP de mozos" }
  ],
  cake: [
    { name: "Simple (1 Piso)", price: 12500, desc: "Frosting clásico con diseño base minimalista" },
    { name: "Bodas (2 Pisos)", price: 25000, desc: "Relleno premium y cascada floral unificada" },
    { name: "Artesanal (3 Pisos)", price: 37500, desc: "Doble altura con decoraciones finas comestibles" },
    { name: "Showstopper (4 Pisos)", price: 50000, desc: "Estructura monumental de autor de alta costura" },
    { name: "Omitida", price: 0, desc: "Sin pastel principal; mesa dulce autosuficiente" }
  ],
  sweet: [
    { name: "Mesa Dulce Sencilla", price: 500, desc: "Alfajores pequeños, frola y cuadraditos tradicionales (2u/inv)" },
    { name: "Clásica de Autor", price: 800, desc: "Lemon pie, brownie y tartas gourmet variadas (2u/inv)" },
    { name: "Premium Boutique", price: 1200, desc: "Cheesecakes individuales, macarons finos e hilos de oro" },
    { name: "Cascada Deluxe VIP", price: 1800, desc: "Cascada de chocolate belga activa y frutas de estación" },
    { name: "Omitida", price: 0, desc: "Sin mesa dulce extra (sólo tarta o cupcakes base)" }
  ],
  vajilla: [
    { name: "Biodegradable", price: 450, desc: "Vajilla descartable lisa de lino ecológico y madera" },
    { name: "Eco-Personalizada", price: 850, desc: "Platos y vasos grabados térmicamente con tu logotipo" },
    { name: "Vidrio & Plata Premium", price: 1350, desc: "Alquiler de platos de sitio de loza, copas y cubiertos" },
    { name: "Cristalera Real Oro", price: 2200, desc: "Copas talladas de lujo y vajilla con bordes dorados" },
    { name: "Omitida", price: 0, desc: "Vajilla estándar sin cargo provista por el salón" }
  ],
  decor: [
    { name: "Boho Chic Minimal", price: 70000, desc: "Caminos rústicos de arpillera, velas y flores secas simples" },
    { name: "Romántico Floral", price: 110000, desc: "Centros florales tupidos y guirnaldas de luces Led" },
    { name: "Retro Vintage", price: 160000, desc: "Muebles restaurados, valijas, luces de filamento y globos" },
    { name: "Luxury Glam", price: 240000, desc: "Instalaciones aéreas, cascadas de luces Led y flores finas" },
    { name: "Temática Fantasía", price: 95000, desc: "Fondo escenográfico temático gigante con globos orgánicos" }
  ],
  activities: [
    { name: "Ninguna (Música)", price: 0, desc: "Playlists de fondo seleccionadas sin show activo" },
    { name: "DJ En Vivo Digital", price: 60000, desc: "DJ profesional con cabina digital y luces rítmicas" },
    { name: "Animador & Kermesse", price: 90000, desc: "Animador coordinando kermesse grande o desafíos grupales" },
    { name: "Banda acústica en vivo", price: 150000, desc: "Elegante show acústico (dúo/trío) durante el cóctel" },
    { name: "Staff Show Temático VIP", price: 210000, desc: "Elenco completo, maquillaje temático y cabina fotográfica" }
  ]
};

export const getActiveBudgetIndices = (config: EventConfigInput) => {
  // 1. Catering
  let cateringIdx = config.cateringOptionIdx;
  if (cateringIdx === undefined) {
    const cuisineMatch = config.foodType;
    if (cuisineMatch?.includes("Premium") || cuisineMatch?.includes("Fina") || cuisineMatch?.includes("Autor") || cuisineMatch?.includes("Gourmet")) {
      cateringIdx = 3; // Gourmet de Autor
    } else if (cuisineMatch?.includes("Asado") || cuisineMatch?.includes("Parrillada")) {
      cateringIdx = 2; // Asado Tradicional
    } else {
      cateringIdx = 2; // Default to Asado
    }
  }

  // 2. Torta
  let cakeIdx = config.cakeOptionIdx;
  if (cakeIdx === undefined) {
    if (config.includeCake === false) {
      cakeIdx = 4; // Omitida
    } else {
      const tiers = config.cakeTiers ?? 2;
      if (tiers === 1) cakeIdx = 0;
      else if (tiers === 2) cakeIdx = 1;
      else if (tiers === 3) cakeIdx = 2;
      else if (tiers >= 4) cakeIdx = 3;
      else cakeIdx = 1;
    }
  }

  // 3. Sweet
  let sweetIdx = config.sweetOptionIdx;
  if (sweetIdx === undefined) {
    const hasSweet = config.selectedSweetTableItems && config.selectedSweetTableItems.length > 0;
    sweetIdx = hasSweet ? 1 : 4; // default to Clásica de Autor if items exist, else Omitida
  }

  // 4. Vajilla
  let vajillaIdx = config.vajillaOptionIdx;
  if (vajillaIdx === undefined) {
    const enabled = config.vajillaEnabled ?? true;
    vajillaIdx = enabled ? 1 : 4; // default to Eco-Personalizada if enabled, else Omitida
  }

  // 5. Decor
  let decorIdx = config.decorOptionIdx;
  if (decorIdx === undefined) {
    const list = config.decorElements || [];
    if (config.density === "premium" || list.length > 3) {
      decorIdx = 3; // Luxury Glam
    } else {
      decorIdx = 1; // Romántico Floral
    }
  }

  // 6. Activities
  let activitiesIdx = config.activitiesOptionIdx;
  if (activitiesIdx === undefined) {
    activitiesIdx = config.includeActivities ? 2 : 0; // default to Kermesse or Ninguno
  }

  return {
    cateringIdx,
    cakeIdx,
    sweetIdx,
    vajillaIdx,
    decorIdx,
    activitiesIdx
  };
};

interface BudgetCalculatorProps {
  config: EventConfigInput;
  onConfigChange?: (newConfig: EventConfigInput) => void;
}

export default function BudgetCalculator({ config, onConfigChange }: BudgetCalculatorProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Extract variables
  const guests = config.guestsCount || 25;
  const indices = getActiveBudgetIndices(config);

  const selectedCateringOpt = BUDGET_OPTIONS.catering[indices.cateringIdx];
  const selectedCakeOpt = BUDGET_OPTIONS.cake[indices.cakeIdx];
  const selectedSweetOpt = BUDGET_OPTIONS.sweet[indices.sweetIdx];
  const selectedVajillaOpt = BUDGET_OPTIONS.vajilla[indices.vajillaIdx];
  const selectedDecorOpt = BUDGET_OPTIONS.decor[indices.decorIdx];
  const selectedActivitiesOpt = BUDGET_OPTIONS.activities[indices.activitiesIdx];

  // Calculations
  const cateringBaseCost = selectedCateringOpt.price * guests;
  const cakeCost = selectedCakeOpt.price;
  const sweetTableCost = selectedSweetOpt.price * guests;
  const vajillaCost = selectedVajillaOpt.price * guests;
  const totalDecorCost = selectedDecorOpt.price;
  const activitiesCost = selectedActivitiesOpt.price;

  const totalBudget = cateringBaseCost + cakeCost + sweetTableCost + vajillaCost + totalDecorCost + activitiesCost;

  // Search dynamic food supplier
  const catererSupplier = SUPPLIERS.find(s => s.category === "Catering") || {
    name: "Catering Ambrosía",
    contactPhone: "+5491134567891",
    zone: "CABA / Zona Sur",
    stars: 5.0,
    reviewsCount: 88,
    description: "Finger food de alta gama con estética de autor unificada."
  };

  const setOptionIndex = (key: keyof EventConfigInput, idx: number) => {
    if (onConfigChange) {
      onConfigChange({
        ...config,
        [key]: idx
      });
    }
  };

  const handleSaveBudget = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const shareText = `Hola! Soy ${config.hostName || "Sofía"}, armé mi evento para ${guests} personas y quiero presupuestar el servicio de autor "${selectedCateringOpt.name}". El presupuesto unificado total es de $${totalBudget.toLocaleString()}. ¡Me encantaría reservar!`;
  const whatsappUrl = `https://wa.me/${catererSupplier.contactPhone.replace(/\+/g, "")}?text=${encodeURIComponent(shareText)}`;

  return (
    <section id="presupuesto-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] relative border-t border-brand-beige">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3 bg-blue-50 border border-blue-100 rounded-full py-1 px-4 w-fit mx-auto animate-pulse">
            PASO 4 · PLANILLA & PRESUPUESTO INTERACTIVO
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Planificador Interactiva de Presupuestos
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-xs text-brand-gray leading-relaxed">
            Personalizá los adicionales y niveles de cada servicio tocando las opciones directamente en la planilla. Los precios de los proveedores se recalculan en tiempo real de forma unificada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Planilla / Invoice ticket representation - Left Side (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white rounded-2xl border border-brand-beige shadow-lg overflow-hidden flex flex-col justify-between h-full">
              
              {/* Ticket header */}
              <div className="bg-brand-brown p-6 text-white text-left relative overflow-hidden shrink-0">
                <div className="absolute right-0 top-0 w-24 h-24 bg-white/5 rounded-full -translate-x-4 -translate-y-4" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">Resumen de Contratación Corta</span>
                    <h3 className="text-2xl font-serif-elegant font-bold mt-1 tracking-tight">Planilla Unificada</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-semibold block text-brand-beige">Nº EV-2026-{guests}</span>
                    <span className="text-[10px] font-semibold block uppercase tracking-wider text-brand-gold/90 mt-1">Sincronizado</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-white/60 block text-[9px] uppercase">Anfitrión/a</span>
                    <strong className="text-white font-medium">{config.hostName || "Sofía"}</strong>
                  </div>
                  <div>
                    <span className="text-white/60 block text-[9px] uppercase">Invitados</span>
                    <strong className="text-white font-medium">{guests} personas</strong>
                  </div>
                  <div>
                    <span className="text-white/60 block text-[9px] uppercase">Ubicación</span>
                    <strong className="text-white font-medium truncate block">{config.location || "Sálon Olivos"}</strong>
                  </div>
                </div>
              </div>

              {/* Itemized lines */}
              <div className="p-5 sm:p-6 space-y-6 flex-1 bg-[radial-gradient(#FAF9FF_1.2px,transparent_1.2px)] [background-size:16px_16px]">
                
                {/* Section I: Gastronomía */}
                <div className="space-y-2 border-b border-brand-beige pb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <Utensils className="w-4 h-4 text-brand-terracotta" />
                      <span>1. Propuesta de Comida ("{selectedCateringOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${cateringBaseCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedCateringOpt.desc} (${selectedCateringOpt.price}/persona)</span>
                    <span className="font-mono text-[10.5px]">{guests} unidades</span>
                  </div>
                  
                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.catering.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("cateringOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.cateringIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.cateringIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          ${opt.price}/p
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section II: Torta */}
                <div className="space-y-2 border-b border-brand-beige pb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <CakeIcon className="w-4 h-4 text-brand-terracotta" />
                      <span>2. Torta Principal del Homenaje ("{selectedCakeOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${cakeCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedCakeOpt.desc}</span>
                    <span className="font-semibold text-[10px] uppercase text-brand-brown/85">
                      {selectedCakeOpt.price > 0 ? "Fijo" : "Sin costo"}
                    </span>
                  </div>

                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.cake.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("cakeOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.cakeIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.cakeIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          {opt.price > 0 ? `$${opt.price.toLocaleString()}` : "Omitir"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section III: Mesa Dulce */}
                <div className="space-y-2 border-b border-brand-beige pb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <Coffee className="w-4 h-4 text-brand-terracotta" />
                      <span>3. Pastelería y Mesa Dulce ("{selectedSweetOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${sweetTableCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedSweetOpt.desc} (${selectedSweetOpt.price}/persona)</span>
                    <span className="font-mono text-[10.5px]">{guests} invitados</span>
                  </div>

                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.sweet.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("sweetOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.sweetIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.sweetIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          {opt.price > 0 ? `$${opt.price}/p` : "Omitir"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section IV: Vajilla */}
                <div className="space-y-2 border-b border-brand-beige pb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <Palette className="w-4 h-4 text-brand-terracotta" />
                      <span>4. Vajilla Personalizada e Impresión ("{selectedVajillaOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${vajillaCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedVajillaOpt.desc} (${selectedVajillaOpt.price}/persona)</span>
                    <span className="font-mono text-[10.5px]">{guests} invitados</span>
                  </div>

                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.vajilla.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("vajillaOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.vajillaIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.vajillaIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          {opt.price > 0 ? `$${opt.price}/p` : "Omitir"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section V: Ambientación */}
                <div className="space-y-2 border-b border-brand-beige pb-4">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <Sparkles className="w-4 h-4 text-brand-terracotta" />
                      <span>5. Ambientación Decorativa & Fondos ("{selectedDecorOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${totalDecorCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedDecorOpt.desc}</span>
                    <span className="font-semibold text-[10.5px] text-brand-brown/80">Costo Fijo</span>
                  </div>

                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.decor.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("decorOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.decorIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.decorIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          ${opt.price.toLocaleString()}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section VI: Animaciones */}
                <div className="space-y-2 pb-2">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-brown">
                    <span className="flex items-center space-x-1.5 uppercase tracking-wider text-[10px]">
                      <UserCheck className="w-4 h-4 text-brand-terracotta" />
                      <span>6. Entretenimiento y DJ ("{selectedActivitiesOpt.name}")</span>
                    </span>
                    <span className="font-mono text-[13px] text-brand-terracotta">${activitiesCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-brand-gray pl-5.5">
                    <span>{selectedActivitiesOpt.desc}</span>
                    <span className="font-semibold text-[10px] text-brand-brown/80">Coordinado</span>
                  </div>

                  {/* Tiers grid */}
                  <div className="ml-5.5 grid grid-cols-2 md:grid-cols-5 gap-1.5 pt-1">
                    {BUDGET_OPTIONS.activities.map((opt, idx) => (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setOptionIndex("activitiesOptionIdx", idx)}
                        className={`p-1.5 text-center rounded-lg text-[9px] border transition-all cursor-pointer flex flex-col justify-between h-11 leading-tight group ${
                          indices.activitiesIdx === idx
                            ? "border-brand-terracotta bg-brand-terracotta text-white font-bold"
                            : "border-brand-beige/60 bg-brand-bg/60 text-brand-brown hover:bg-brand-beige hover:border-brand-brown/40"
                        }`}
                        title={opt.desc}
                      >
                        <span className="line-clamp-2 block leading-none font-medium mb-1">{opt.name}</span>
                        <span className={`font-mono block text-[8px] font-bold ${
                          indices.activitiesIdx === idx ? "text-brand-gold" : "text-brand-terracotta"
                        }`}>
                          {opt.price > 0 ? `$${opt.price.toLocaleString()}` : "Omitir"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Total Summary Footer of Ticket */}
              <div className="bg-brand-bg border-t border-dashed border-brand-beige p-6 shrink-0 text-left">
                <div className="flex flex-col sm:flex-row items-baseline sm:items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-brand-gray uppercase tracking-wider">COTIZACIÓN TOTAL ESTIMADA EN ARS</span>
                    <div className="text-4xl font-serif-elegant font-bold text-[#2D6A4F] tracking-tight mt-1">
                      ${totalBudget.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right sm:text-right mt-3 sm:mt-0">
                    <span className="block text-[9px] uppercase tracking-widest text-[#2D6A4F] font-bold bg-emerald-50 px-2.5 py-1 border border-emerald-100 rounded-sm mb-1 w-fit sm:ml-auto">
                      ✓ Congelado Unificado
                    </span>
                    <p className="text-[10px] text-brand-gray">Rango de mercado unificado:</p>
                    <span className="text-[11px] font-mono font-bold text-brand-brown">
                      ${Math.round(totalBudget * 0.96).toLocaleString()} - ${Math.round(totalBudget * 1.04).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Supplier Connection Panel - Right Side (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Catering Supplier Card */}
            <div className="bg-white rounded-2xl border border-brand-beige p-6 shadow-md text-left flex flex-col justify-between h-full space-y-6">
              <div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-brand-terracotta bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-sm w-fit block mb-4">
                  PROVEEDOR GASTRONÓMICO RECOMENDADO
                </span>

                <div className="flex items-center space-x-3 pb-4 border-b border-brand-bg">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-brand-gold bg-brand-beige flex items-center justify-center text-xl">
                    🍳
                  </div>
                  <div>
                    <h4 className="text-base font-serif-elegant font-bold text-brand-brown">
                      {catererSupplier.name}
                    </h4>
                    <p className="text-[10px] text-brand-gray uppercase tracking-wider font-semibold font-mono">
                      Catering & Finger Food de Autor · {catererSupplier.zone}
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 mt-4 text-xs text-brand-brown/95">
                  <div className="bg-brand-bg/50 p-3 rounded-lg border border-brand-beige">
                    <p className="text-[11.5px] leading-relaxed">
                      "Ofrecemos platillos de estación perfectamente coordinados con la gama cromática seleccionada por el anfitrión. Nos encargamos de toda la vajilla pesada e hilo de servilletas en encuentros formales."
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-white p-2.5 rounded border border-brand-beige/50">
                      <span className="block text-brand-gray text-[9px] uppercase">Calificación</span>
                      <strong className="text-brand-brown font-bold font-mono">★ {catererSupplier.stars} Estrellas</strong>
                    </div>
                    <div className="bg-white p-2.5 rounded border border-brand-beige/50">
                      <span className="block text-brand-gray text-[9px] uppercase">Reseñas</span>
                      <strong className="text-brand-brown font-bold font-mono">{catererSupplier.reviewsCount} Clientes VIP</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTION: CONNECT DIRECTLY TO SUPPLIER via pre-configured text */}
              <div className="space-y-3 pt-4 border-t border-brand-bg">
                <p className="text-[10px] text-brand-gray leading-tight flex items-start space-x-1.5 bg-brand-bg/40 p-2 rounded">
                  <Info className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    Hacé click para abrir directamente un chat de WhatsApp con el proveedor con los datos de tu evento pre-cargados automáticamente.
                  </span>
                </p>

                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-2 text-center shadow-md active:scale-97"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar WhatsApp al Proveedor</span>
                </a>

                {/* Additional file actions */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button
                    onClick={handleSaveBudget}
                    className="py-2.5 bg-brand-beige hover:bg-brand-brown hover:text-white text-brand-brown border border-brand-beige rounded text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    {isSaved ? "✓ Cotización Guardada" : "Guardar Propuesta"}
                  </button>

                  <button
                    onClick={() => {
                      setCopiedLink(true);
                      navigator.clipboard.writeText(JSON.stringify(config, null, 2));
                      setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="py-2.5 bg-white hover:bg-blue-50 text-brand-brown border border-brand-beige rounded text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    {copiedLink ? "✓ Copiado en Portapapeles" : "Copiar Config."}
                  </button>
                </div>
              </div>

            </div>

            {/* Note decoration disclaimer */}
            <div className="bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-brand-beige text-left">
              <span className="block text-[9.5px] font-bold uppercase text-brand-brown tracking-wider mb-1">
                📍 Información de Garantías del Proveedor:
              </span>
              <p className="text-[10px] text-brand-gray leading-normal">
                Todas las transacciones y contrataciones entabladas con <strong>{catererSupplier.name}</strong> a través de Eventify cuentan con cobertura de reembolso total en caso de inclemencias meteorológicas que impidan la correcta celebración.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
