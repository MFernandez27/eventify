import React, { useState, useRef, useEffect } from "react";
import { 
  Upload, 
  Check, 
  Utensils, 
  Sparkles, 
  Music, 
  Heart, 
  ChevronRight, 
  Trash2, 
  Smartphone, 
  DollarSign, 
  UserCheck, 
  Coffee,
  X,
  Cake as CakeIcon,
  Palette,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  Crown,
  Smile,
  Leaf,
  Circle
} from "lucide-react";
import { CUISINES_DATA, THEMES_INFO, SWEET_TABLE_OPTIONS } from "./data";
import { EventConfigInput } from "./types";

interface ServicesVisualizerProps {
  config: EventConfigInput;
  onConfigChange: (config: EventConfigInput) => void;
}

export default function ServicesVisualizer({ config, onConfigChange }: ServicesVisualizerProps) {
  const [activeTab, setActiveTab] = useState<"vajilla" | "comida" | "decoracion" | "actividades" | "resumen">("vajilla");

  // Autocomplete search states
  const [foodQuery, setFoodQuery] = useState<string>("");
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync basic configurations onMount if missing
  useEffect(() => {
    if (config) {
      const updates: Partial<EventConfigInput> = {};
      let hasUpdates = false;

      if (config.vajillaEnabled === undefined) {
        updates.vajillaEnabled = true;
        hasUpdates = true;
      }
      if (config.vajillaName === undefined) {
        updates.vajillaName = config.hostName || "Sofía";
        hasUpdates = true;
      }
      if (config.vajillaAge === undefined) {
        updates.vajillaAge = `${config.hostAge || "5"} Años`;
        hasUpdates = true;
      }
      if (config.vajillaColor === undefined) {
        updates.vajillaColor = config.colors?.[0] || "#D8B7A3";
        hasUpdates = true;
      }
      if (config.vajillaStyle === undefined) {
        updates.vajillaStyle = "Elegante";
        hasUpdates = true;
      }
      if (config.vajillaTextColor === undefined) {
        updates.vajillaTextColor = "#5A4638";
        hasUpdates = true;
      }
      if (config.vajillaWithCups === undefined) {
        updates.vajillaWithCups = true;
        hasUpdates = true;
      }
      if (config.cakeTiers === undefined) {
        updates.cakeTiers = 2;
        hasUpdates = true;
      }
      if (config.cakeFrostingColor === undefined) {
        updates.cakeFrostingColor = config.colors?.[2] || "#FAF7F2";
        hasUpdates = true;
      }
      if (config.foodType === undefined) {
        updates.foodType = "Pastelería Fina & Mesa de Té";
        hasUpdates = true;
      }
      if (config.selectedFoodItems === undefined) {
        updates.selectedFoodItems = [
          "Trio de Macarons pintados en Polvo de Oro",
          "Cupcakes de Buttercream y Rosas de Jardín"
        ];
        hasUpdates = true;
      }
      if (config.decorElements === undefined) {
        updates.decorElements = [
          "Backdrop circular de lino",
          "Guirnaldas microled de luz cálida",
          "Arreglos de rosas silvestres y eucaliptos de estación"
        ];
        hasUpdates = true;
      }

      if (hasUpdates) {
        onConfigChange({
          ...config,
          ...updates
        });
      }
    }
  }, [config]);

  // Handle manual file selection
  const handleVajillaImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onConfigChange({
          ...config,
          vajillaUploadedImg: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Drag-and-Drop file uploads
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        onConfigChange({
          ...config,
          vajillaUploadedImg: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Gastronomy Selection helpers
  const handleCuisineSelect = (cuisineName: string) => {
    const found = CUISINES_DATA.find(c => c.name.toLowerCase().includes(cuisineName.toLowerCase()) || cuisineName.toLowerCase().includes(c.name.toLowerCase()));
    
    // Automatically select the first 2 dishes as safe defaults for this cuisine
    const defaultDishes = found ? found.dishes.map(d => d.name) : [];
    
    onConfigChange({
      ...config,
      foodType: cuisineName,
      selectedFoodItems: defaultDishes
    });
    setFoodQuery(cuisineName);
    setShowSuggestions(false);
  };

  const toggleFoodItem = (dishName: string) => {
    const items = config.selectedFoodItems || [];
    if (items.includes(dishName)) {
      onConfigChange({
        ...config,
        selectedFoodItems: items.filter(i => i !== dishName)
      });
    } else {
      onConfigChange({
        ...config,
        selectedFoodItems: [...items, dishName]
      });
    }
  };

  const toggleDecorElement = (element: string) => {
    const decors = config.decorElements || [];
    if (decors.includes(element)) {
      onConfigChange({
        ...config,
        decorElements: decors.filter(e => e !== element)
      });
    } else {
      onConfigChange({
        ...config,
        decorElements: [...decors, element]
      });
    }
  };

  // Filter cuisines suggestions while typing
  const suggestedCuisines = foodQuery.trim() === "" 
    ? CUISINES_DATA 
    : CUISINES_DATA.filter(c => c.name.toLowerCase().includes(foodQuery.toLowerCase()));

  // Active cuisine details based on current config's choice or parsed query
  const activeCuisine = CUISINES_DATA.find(c => c.name === config.foodType) 
    || CUISINES_DATA.find(c => c.name.toLowerCase().includes((config.foodType || "").toLowerCase()))
    || CUISINES_DATA[2]; // fallback to tea house pastry

  // Calculate live price of catering
  const guests = config.guestsCount || 25;
  const itemizedDishes = activeCuisine?.dishes.filter(d => (config.selectedFoodItems || []).includes(d.name)) || [];
  const costPerHead = itemizedDishes.reduce((acc, current) => acc + current.pricePerPerson, 0);
  const totalCateringCost = costPerHead * guests;

  // Active theme presets
  const activeThemeMeta = THEMES_INFO.find(t => t.value === config.theme) || THEMES_INFO[10];

  return (
    <section id="servicios-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
            PASO 3 · Vajilla y Detalles de Producto
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Servicios Personalizables & Proveedores
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-sm text-brand-gray leading-relaxed">
            Diseñá tu vajilla de autor, seleccioná la propuesta gourmet interactiva, y definí las actividades de entretenimiento de autor. Conectamos directamente con los proveedores y calculamos los costos en tiempo real.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 pb-2 border-b border-brand-beige">
          {[
            { id: "vajilla", label: "A. Vajilla & Vasos", icon: Utensils },
            { id: "comida", label: "B. Propuesta Gastronómica & Torta", icon: CakeIcon },
            { id: "decoracion", label: "C. Decoración de Autor", icon: Sparkles },
            { id: "actividades", label: "D. Actividades & Entretenimiento", icon: Music },
            { id: "resumen", label: "📋 Resumen de Proveedores", icon: UserCheck }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-3 text-xs uppercase font-bold tracking-widest rounded-t-lg transition-all border-b-2 cursor-pointer ${
                  isActive
                    ? "border-blue-600 bg-brand-bg text-blue-600 font-extrabold shadow-2xs"
                    : "border-transparent text-brand-gray hover:text-brand-brown hover:bg-brand-bg/40"
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workspace Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-brand-bg/40 p-6 sm:p-10 rounded-2xl border border-brand-beige">
          
          {/* Active Work Panel - Left Side (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* 1. VAJILLA & GLASSWARE WORKSPACE */}
            {activeTab === "vajilla" && (
              <div className="space-y-6">
                <div className="flex items-start justify-between border-b border-brand-beige pb-4">
                  <div>
                    <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                      Vajilla & Vasos Personalizados
                    </h3>
                    <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                      Elegí vajilla ecológica grabada térmicamente con tu nombre y temática, o utilizá la vajilla tradicional formal de porcelana provista por el catering.
                    </p>
                  </div>

                  {/* FORMAL / DISPOSABLE OPTIONAL TOGGLE */}
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-brand-gray uppercase font-bold mb-1">Formato de Vajilla</span>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={config.vajillaEnabled ?? true} 
                        onChange={(e) => onConfigChange({ ...config, vajillaEnabled: e.target.checked })} 
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-brand-nude/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                      <span className="ml-2 text-xs font-bold text-brand-brown">{config.vajillaEnabled ?? true ? "Ecológica" : "Tradicional"}</span>
                    </label>
                  </div>
                </div>

                {!(config.vajillaEnabled ?? true) ? (
                  // Traditional Porcelain mode
                  <div className="bg-white p-6 rounded-xl border border-brand-beige/80 text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <h4 className="font-serif-elegant font-bold text-[15px] text-brand-brown">
                      Vajilla Tradicional Fina & Cristalería de Gala
                    </h4>
                    <p className="text-xs text-brand-gray leading-relaxed max-w-md mx-auto">
                      Has desactivado la vajilla descartable. Para tu encuentro formal se utilizarán platos circulares de porcelana blanca con ribetes de oro e hilado italiano, cubiertos de acero satinado pesado y copas de cristal importadas tradicionales, provistas sin costo adicional por el catering de elite seleccionado.
                    </p>
                    <div className="inline-block bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      ✓ Ideal para Encuentros Formales / Adultos
                    </div>
                  </div>
                ) : (
                  // Customized eco mode
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                          Nombre para Grabar en Platos & Vasos
                        </label>
                        <input
                          type="text"
                          value={config.vajillaName ?? ""}
                          onChange={(e) => onConfigChange({ ...config, vajillaName: e.target.value })}
                          placeholder="Ej: Sofía, Bauti, Graduados"
                          className="w-full bg-white border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-blue-600 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                          Edad / Motivo o Leyenda Secundaria
                        </label>
                        <input
                          type="text"
                          value={config.vajillaAge ?? ""}
                          onChange={(e) => onConfigChange({ ...config, vajillaAge: e.target.value })}
                          placeholder="Ej: 5 años, Mis 40, Bautismo"
                          className="w-full bg-white border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-blue-600 font-medium"
                        />
                      </div>
                    </div>

                    {/* Vasos option selection */}
                    <div className="bg-white p-3.5 rounded-lg border border-brand-beige flex items-center justify-between">
                      <div>
                        <span className="block text-xs font-bold text-brand-brown">Vasos Personalizados</span>
                        <span className="block text-[10px] text-brand-gray mt-0.5">Incluye vasos ecológicos de polipapel grabados con el mismo logo, insignia y temática del evento</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={config.vajillaWithCups ?? true} 
                          onChange={(e) => onConfigChange({ ...config, vajillaWithCups: e.target.checked })} 
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-brand-nude peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    {/* Color background customization */}
                    <div>
                      {/* Suggested colors from event definition palette */}
                      {config.colors && config.colors.length > 0 && (
                        <div className="mb-3.5 bg-brand-beige/20 p-3 rounded-xl border border-brand-beige/70">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-2 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-terracotta inline-block animate-pulse"></span>
                            Sugerencia (Tus colores de definición):
                          </span>
                          <div className="flex flex-wrap gap-2 items-center">
                            {config.colors.map((hex, index) => (
                              <button
                                key={`event-decor-col-${index}-${hex}`}
                                type="button"
                                onClick={() => onConfigChange({ ...config, vajillaColor: hex })}
                                className={`flex items-center space-x-1.5 py-1.5 px-2.5 rounded-full border text-[10px] font-bold transition-all hover:scale-[1.03] cursor-pointer shadow-3xs ${
                                  config.vajillaColor?.toLowerCase() === hex?.toLowerCase() 
                                    ? "bg-brand-terracotta text-white border-brand-terracotta shadow-xs" 
                                    : "bg-white text-brand-brown border-brand-beige hover:border-brand-terracotta"
                                }`}
                              >
                                <span 
                                  className="w-3 h-3 rounded-full border border-black/10 shrink-0" 
                                  style={{ backgroundColor: hex }} 
                                />
                                <span>Color de Tu Paleta #{index + 1} ({hex})</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                          Color de Fondo de la Vajilla
                        </label>
                        <span className="text-[9px] font-mono font-semibold text-brand-gray">Elegí cualquier color libremente</span>
                      </div>
                      <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-brand-beige">
                        <div className="flex items-center space-x-2">
                          {["#D8B7A3", "#FAF7F2", "#B9826B", "#5A4638", "#C8A86B", "#7A746E"].map(hex => (
                            <button
                              key={hex}
                              type="button"
                              onClick={() => onConfigChange({ ...config, vajillaColor: hex })}
                              className={`w-6 h-6 rounded-full border transition-all ${
                                config.vajillaColor === hex ? "scale-125 border-brand-brown ring-2 ring-blue-600" : "border-black/10"
                              }`}
                              style={{ backgroundColor: hex }}
                              title={`Color prediseñado ${hex}`}
                            />
                          ))}
                        </div>
                        <div className="w-px h-6 bg-brand-beige/80" />
                        
                        {/* ANY COLOR PICKER INPUT */}
                        <div className="flex items-center space-x-2 shrink-0">
                          <input 
                            type="color" 
                            value={config.vajillaColor || "#D8B7A3"} 
                            onChange={(e) => onConfigChange({ ...config, vajillaColor: e.target.value })}
                            className="w-8 h-8 rounded border border-brand-beige cursor-pointer p-0 overflow-hidden" 
                            title="Desplegar paleta libre cromática"
                          />
                          <span className="text-xs font-mono font-bold text-brand-brown/80 uppercase">{config.vajillaColor}</span>
                        </div>
                      </div>
                    </div>

                    {/* Vajilla Style Selector */}
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                        Estilo Visual de la Vajilla (Insignia)
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {[
                          { id: "Elegante", label: "Elegante", icon: Crown },
                          { id: "Niños", label: "Niños / Infantil", icon: Smile },
                          { id: "Moderno", label: "Moderno", icon: Sparkles },
                          { id: "Rústico", label: "Rústico / Boho", icon: Leaf },
                          { id: "Minimalista", label: "Minimalista", icon: Circle },
                        ].map((s) => {
                          const IconComponent = s.icon;
                          const isSelected = (config.vajillaStyle || "Elegante") === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => {
                                onConfigChange({ ...config, vajillaStyle: s.id });
                              }}
                              className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all cursor-pointer ${
                                isSelected
                                  ? "border-brand-brown bg-brand-beige/20 ring-1 ring-brand-brown shadow-xs"
                                  : "border-brand-beige bg-white hover:bg-brand-bg/40 hover:border-brand-nude"
                              }`}
                            >
                              <IconComponent className={`w-4 h-4 mb-1 ${isSelected ? "text-brand-brown" : "text-brand-gray"}`} />
                              <span className={`text-[9px] uppercase font-bold tracking-wider ${isSelected ? "text-brand-brown" : "text-brand-gray"}`}>
                                {s.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Lettering Text Color Customization */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                          Color de Letra / Estampado
                        </label>
                        <span className="text-[9px] font-mono font-semibold text-brand-gray">Elegí el tono de la tipografía</span>
                      </div>
                      <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-brand-beige">
                        <div className="flex items-center space-x-2">
                          {["#5A4638", "#121212", "#C8A86B", "#1E3A8A", "#FAF7F2", "#B91C1C"].map(hex => (
                            <button
                              key={hex}
                              type="button"
                              onClick={() => onConfigChange({ ...config, vajillaTextColor: hex })}
                              className={`w-6 h-6 rounded-full border transition-all ${
                                config.vajillaTextColor === hex ? "scale-125 border-brand-brown ring-1 ring-brand-brown" : "border-black/10"
                              }`}
                              style={{ backgroundColor: hex }}
                              title={`Color de letra ${hex}`}
                            />
                          ))}
                        </div>
                        <div className="w-px h-6 bg-brand-beige/80" />
                        
                        {/* ANY COLOR PICKER INPUT */}
                        <div className="flex items-center space-x-2 shrink-0">
                          <input 
                            type="color" 
                            value={config.vajillaTextColor || "#5A4638"} 
                            onChange={(e) => onConfigChange({ ...config, vajillaTextColor: e.target.value })}
                            className="w-8 h-8 rounded border border-brand-beige cursor-pointer p-0 overflow-hidden" 
                            title="Personalizar color de letra"
                          />
                          <span className="text-xs font-mono font-bold text-brand-brown/80 uppercase">{config.vajillaTextColor || "#5A4638"}</span>
                        </div>
                      </div>
                    </div>

                    {/* DRAG AND DROP FILE UPLOADER */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-2">
                        Fotografía, Isotipo o Dibujo para Imprimir en el Plato (Opcional)
                      </label>
                      <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed p-6 rounded-lg text-center cursor-pointer transition-all ${
                          isDragging 
                            ? "border-blue-600 bg-blue-50/50" 
                            : config.vajillaUploadedImg 
                              ? "border-emerald-500 bg-emerald-50/10" 
                              : "border-brand-nude/60 hover:border-blue-500 bg-white"
                        }`}
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleVajillaImageUpload}
                          accept="image/*"
                          className="hidden"
                        />
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${isDragging ? "text-blue-600 animate-bounce" : config.vajillaUploadedImg ? "text-emerald-500" : "text-brand-nude"}`} />
                        <p className="text-xs font-semibold text-brand-brown">
                          {config.vajillaUploadedImg ? "✓ ¡Imagen Cargada Correctamente!" : "Arrastrá tu imagen acá o hacé click para explorar"}
                        </p>
                        <p className="text-[10px] text-brand-gray mt-1">
                          Soporta archivos JPG, PNG y SVG. Se proyectará instantáneamente sobre el mockup del plato.
                        </p>
                      </div>

                      {/* REAL-TIME SLIDERS FOR CROP/ALIGNMENT CONTROLS */}
                      {config.vajillaUploadedImg && (
                        <div className="mt-4 p-4 bg-blue-50/40 rounded-xl border border-blue-100 space-y-3.5">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-800">
                            📐 Alineación e Impronta del Diseño sobre el Plato:
                          </span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {/* Sliders row 1 */}
                            <div>
                              <div className="flex justify-between text-[10px] font-semibold text-brand-brown mb-1">
                                <span>Escalar Imagen (Zoom)</span>
                                <span className="font-mono text-blue-700">{Math.round((config.vajillaImgScale ?? 1.0) * 100)}%</span>
                              </div>
                              <input 
                                type="range" 
                                min="0.2" 
                                max="3.0" 
                                step="0.05"
                                value={config.vajillaImgScale ?? 1.0}
                                onChange={(e) => onConfigChange({ ...config, vajillaImgScale: parseFloat(e.target.value) })}
                                className="w-full accent-blue-600 h-1 bg-brand-beige rounded"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[10px] font-semibold text-brand-brown mb-1">
                                <span>Rotación (Giro)</span>
                                <span className="font-mono text-blue-700">{config.vajillaImgRotate ?? 0}°</span>
                              </div>
                              <input 
                                type="range" 
                                min="-180" 
                                max="180" 
                                step="5"
                                value={config.vajillaImgRotate ?? 0}
                                onChange={(e) => onConfigChange({ ...config, vajillaImgRotate: parseInt(e.target.value) })}
                                className="w-full accent-blue-600 h-1 bg-brand-beige rounded"
                              />
                            </div>

                            {/* Sliders row 2 */}
                            <div>
                              <div className="flex justify-between text-[10px] font-semibold text-brand-brown mb-1">
                                <span>Mover Horizontal (Eje X)</span>
                                <span className="font-mono text-blue-700">{config.vajillaImgX ?? 0}px</span>
                              </div>
                              <input 
                                type="range" 
                                min="-150" 
                                max="150" 
                                step="1"
                                value={config.vajillaImgX ?? 0}
                                onChange={(e) => onConfigChange({ ...config, vajillaImgX: parseInt(e.target.value) })}
                                className="w-full accent-blue-600 h-1 bg-brand-beige rounded"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[10px] font-semibold text-brand-brown mb-1">
                                <span>Mover Vertical (Eje Y)</span>
                                <span className="font-mono text-blue-700">{config.vajillaImgY ?? 0}px</span>
                              </div>
                              <input 
                                type="range" 
                                min="-150" 
                                max="150" 
                                step="1"
                                value={config.vajillaImgY ?? 0}
                                onChange={(e) => onConfigChange({ ...config, vajillaImgY: parseInt(e.target.value) })}
                                className="w-full accent-blue-600 h-1 bg-brand-beige rounded"
                              />
                            </div>
                          </div>

                          <div className="text-[9px] text-blue-600 font-semibold flex justify-end">
                            <button 
                              type="button" 
                              onClick={() => onConfigChange({
                                ...config,
                                vajillaImgScale: 1.0,
                                vajillaImgX: 0,
                                vajillaImgY: 0,
                                vajillaImgRotate: 0
                              })}
                              className="underline hover:text-blue-800"
                            >
                              Restablecer alineación
                            </button>
                          </div>
                        </div>
                      )}
                    </div>


                  </div>
                )}
              </div>
            )}

            {/* 2. DYNAMIC GASTRONOMY WITH AUTOCOMPLETE & CAKE INTEGRATION */}
            {activeTab === "comida" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                    Propuesta Gastronómica & Repostería
                  </h3>
                  <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                    Escribí y elegí sugerencias estilizadas para tu banquete. Al cambiar el tipo de cocina, Eventify te conectará con el proveedor calificado y actualizará el precio del cubierto con fotos reales.
                  </p>
                </div>

                {/* AUTOCOMPLETE DIALOG TYPE */}
                <div className="p-4 bg-white rounded-xl border border-brand-beige relative z-20 space-y-3">
                  <div className="relative">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                      1. ¿Qué tipo de comida/cocina preferís? (Escribí y elegí sugerencias)
                    </label>
                    <div className="flex items-center relative">
                      <input 
                        type="text"
                        value={foodQuery || config.foodType || ""}
                        onChange={(e) => {
                          setFoodQuery(e.target.value);
                          setShowSuggestions(true);
                          onConfigChange({ ...config, foodType: e.target.value });
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        placeholder="Ej. Italiana, Criolla, Sushi, Pastelería..."
                        className="w-full bg-brand-bg/70 border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-blue-600 font-semibold"
                      />
                      {(foodQuery || config.foodType) && (
                        <button 
                          onClick={() => { setFoodQuery(""); onConfigChange({ ...config, foodType: "", selectedFoodItems: [] }); }}
                          className="absolute right-3.5 top-3 text-brand-gray hover:text-brand-brown"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* DROP SUGGESTIONS OVERLAY */}
                    {showSuggestions && suggestedCuisines.length > 0 && (
                      <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-brand-beige rounded-lg shadow-lg z-30 max-h-48 overflow-y-auto divide-y divide-brand-bg">
                        {suggestedCuisines.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleCuisineSelect(item.name)}
                            className="p-3 text-xs text-brand-brown hover:bg-blue-50 cursor-pointer flex items-center justify-between font-medium"
                          >
                            <span>{item.name}</span>
                            <span className="text-[10px] text-blue-600 font-bold bg-blue-50/50 px-2 py-0.5 rounded border border-blue-100">
                              {item.supplierName}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Suggestion Quick Chips */}
                  <div className="flex flex-wrap gap-1 mt-1">
                    <span className="text-[9px] text-brand-gray self-center mr-1 uppercase font-bold">Populares:</span>
                    {CUISINES_DATA.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleCuisineSelect(c.name)}
                        className={`text-[9.5px] px-2 py-0.5 rounded-full border transition-all ${
                          config.foodType === c.name 
                            ? "bg-blue-600 text-white border-blue-600 font-bold" 
                            : "bg-brand-bg text-brand-brown border-transparent hover:border-brand-beige"
                        }`}
                      >
                        {c.name.split("/")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* DYNAMIC DISH LIST FOR SELECTED CUISINE */}
                {activeCuisine && (
                  <div className="space-y-3.5 bg-brand-bg/50 p-4 rounded-xl border border-brand-beige relative z-10 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-beige pb-2 gap-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-terracotta">
                          Menú sugerido de {activeCuisine.name}
                        </h4>
                        <p className="text-[10px] text-brand-gray">Marcá los platos del banquete para recalcular el catering automáticamente.</p>
                      </div>
                      
                      {/* Live calculation info widget */}
                      <div className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded border border-emerald-100 text-right shrink-0">
                        Total Catering ({guests} pers): <strong className="text-emerald-700 text-xs">${totalCateringCost.toLocaleString() || "0"}</strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                      {activeCuisine.dishes.map((dish) => {
                        const isChecked = (config.selectedFoodItems || []).includes(dish.name);
                        return (
                          <div 
                            key={dish.name}
                            onClick={() => toggleFoodItem(dish.name)}
                            className={`p-3 bg-white border rounded-xl cursor-pointer hover:border-blue-400 transition-all flex items-start space-x-2.5 ${
                              isChecked ? "ring-2 ring-blue-600 border-blue-600 shadow-xs" : "border-brand-beige"
                            }`}
                          >
                            <img 
                              src={dish.image} 
                              alt={dish.name} 
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-lg object-cover shrink-0 bg-brand-beige border" 
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <span className="text-[11px] font-bold text-brand-brown truncate pr-1" title={dish.name}>
                                  {dish.name}
                                </span>
                                <span className="text-[10px] font-mono font-bold text-emerald-700">
                                  ${dish.pricePerPerson.toLocaleString()}
                                </span>
                              </div>
                              <p className="text-[9.5px] text-brand-gray leading-tight line-clamp-2 mt-0.5">{dish.description}</p>
                              <div className="mt-1 flex items-center justify-end text-[9px] font-bold uppercase tracking-widest text-blue-600">
                                {isChecked ? "✓ Seleccionado" : "+ Agregar"}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 🎂 INTEGRATED CAKE (TORTA) CONTROLS - Moved from Render panel to Food! */}
                <div className="p-4 bg-white/90 rounded-xl border border-brand-beige space-y-4">
                  <div className="flex items-center justify-between border-b border-brand-bg pb-2">
                    <div className="flex items-center space-x-2">
                      <CakeIcon className="text-brand-terracotta w-5 h-5" />
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                          2. Torta del Festejo (Opcional)
                        </h4>
                        <p className="text-[10.5px] text-brand-gray">Configurá la torta o desactivala si no es un cumpleaños.</p>
                      </div>
                    </div>

                    {/* CAKE OPTIONAL SWITCH */}
                    <div className="flex items-center space-x-1.5">
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={config.includeCake ?? true} 
                          onChange={(e) => onConfigChange({ ...config, includeCake: e.target.checked })} 
                          className="sr-only peer"
                        />
                        <div className="w-10 h-5.5 bg-brand-nude/70 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4.5 after:w-4.5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                      <span className="text-[10px] font-bold text-brand-brown">
                        {config.includeCake ?? true ? "Incluir" : "Omitir"}
                      </span>
                    </div>
                  </div>

                  {config.includeCake ?? true ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                          Pisos de la Torta
                        </label>
                        <select
                          value={config.cakeTiers ?? 2}
                          onChange={(e) => onConfigChange({ ...config, cakeTiers: Number(e.target.value) })}
                          className="w-full bg-brand-bg border border-brand-beige text-[11px] text-brand-brown rounded p-2 focus:outline-none focus:border-blue-600 font-semibold"
                        >
                          <option value={1}>1 Piso Dulce</option>
                          <option value={2}>2 Pisos Standard</option>
                          <option value={3}>3 Pisos Premium</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                          Color de Cobertura (Glaseado / Frosting)
                        </label>
                        <div className="flex items-center space-x-2 pt-1">
                          {config.colors?.slice(0, 3).map((col, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onConfigChange({ ...config, cakeFrostingColor: col })}
                              className={`w-6 h-6 rounded-full border relative ${config.cakeFrostingColor === col ? "ring-2 ring-blue-600" : "border-black/10"}`}
                              style={{ backgroundColor: col }}
                              title={`Usar color ${col}`}
                            />
                          ))}
                          <input 
                            type="color" 
                            value={config.cakeFrostingColor || "#FAF7F2"} 
                            onChange={(e) => onConfigChange({ ...config, cakeFrostingColor: e.target.value })}
                            className="w-7 h-7 rounded border border-brand-beige cursor-pointer p-0 overflow-hidden shrink-0" 
                            title="Fijar color libre para la torta"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-brand-bg/55 p-3 rounded-lg text-center border border-dashed border-brand-beige">
                      <p className="text-[10px] text-brand-gray font-medium">
                        🚫 Has omitido la Torta Principal. El presupuesto total se reducirá adecuadamente.
                      </p>
                    </div>
                  )}
                </div>

                {/* 🍰 TABLE SWEET OPTIONS (MESA DULCE ADICIONAL) - INDEPENDENT FROM CUISINE THEME! */}
                <div className="p-4 bg-white/90 rounded-xl border border-brand-beige space-y-3">
                  <div className="border-b border-brand-bg pb-2 flex items-center space-x-1.5">
                    <Coffee className="text-brand-terracotta w-4 h-4" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                        3. Mesa Dulce & Bocados de Pastelería (Independientes, Opcional)
                      </h4>
                      <p className="text-[10px] text-brand-gray">Podés agregar postres tradicionales premium que gusten a todos.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
                    {SWEET_TABLE_OPTIONS.map((item) => {
                      const selectedItems = config.selectedSweetTableItems || [];
                      const isChecked = selectedItems.includes(item.name);
                      
                      const toggleSweetItem = () => {
                        let updated: string[];
                        if (isChecked) {
                          updated = selectedItems.filter(i => i !== item.name);
                        } else {
                          updated = [...selectedItems, item.name];
                        }
                        onConfigChange({ ...config, selectedSweetTableItems: updated });
                      };

                      return (
                        <div 
                          key={item.name}
                          onClick={toggleSweetItem}
                          className={`p-2.5 bg-white border rounded-lg cursor-pointer hover:border-blue-400 transition-all flex items-start space-x-2.5 ${
                            isChecked ? "ring-1.5 ring-blue-600 border-blue-600 bg-blue-50/5 shadow-3xs" : "border-brand-beige/80"
                          }`}
                        >
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-md object-cover bg-brand-beige shrink-0" 
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <span className="text-[10.5px] font-bold text-brand-brown truncate pr-1" title={item.name}>
                                {item.name}
                              </span>
                              <span className="text-[9.5px] font-mono font-bold text-emerald-700 shrink-0">
                                ${item.pricePerUnit.toLocaleString()}/u
                              </span>
                            </div>
                            <p className="text-[9px] text-brand-gray leading-tight line-clamp-1.5 mt-0.5">{item.description}</p>
                            <div className="mt-1 flex items-center justify-end text-[8.5px] font-bold uppercase text-blue-600">
                              {isChecked ? "✓ Incluido en Mesa Dulce" : "+ Agregar"}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 3. DECORATION WORKSPACE */}
            {activeTab === "decoracion" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                    Decoración & Ambientación de Autor
                  </h3>
                  <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                    Sincronizá la gama de colores y los módulos decorativos para crear una escenografía inolvidable. El uso de guirnaldas microled, arreglos botánicos de estación y linos eleva la impronta artística del encuentro.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Backdrop circular de lino",
                    "Backdrop de madera rústica con logo tallado",
                    "Guirnaldas microled de luz cálida",
                    "Arreglos de rosas silvestres y eucaliptos de estación",
                    "Cartelería neón con frase de cabecera",
                    "Sector photobooth con sillones vintage de cuero",
                    "Estructura rústica exterior para picnic",
                    "Lustrosos pedestales dorados para flores",
                    "Banderines tejidos al crochet orgánicos",
                    "Camino de mesa de arpillera natural"
                  ].map(element => {
                    const isSelected = (config.decorElements || []).includes(element);
                    return (
                      <button
                        key={element}
                        onClick={() => toggleDecorElement(element)}
                        className={`p-4 rounded-xl border text-left text-xs transition-colors flex items-start space-x-2.5 cursor-pointer ${
                          isSelected
                            ? "border-blue-600 bg-blue-50/5 text-brand-brown font-semibold"
                            : "border-brand-beige bg-white text-brand-brown hover:bg-brand-bg"
                        }`}
                      >
                        <div className={`w-4 h-4 rounded-full border border-brand-nude flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? 'bg-blue-600 border-transparent text-white' : ''}`}>
                          {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span>{element}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. ACTIVITIES WORKSPACE (WITH OPTIONAL TOGGLE) */}
            {activeTab === "actividades" && (
              <div className="space-y-6">
                <div className="flex items-start justify-between border-b border-brand-beige pb-4">
                  <div>
                    <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                      Actividades & Animación
                    </h3>
                    <p className="text-xs text-brand-gray mt-1 leading-relaxed">
                      Elegí audaces entretenimientos tematizados de primer nivel para tus invitados, o podés optar por no tener actividades.
                    </p>
                  </div>

                  {/* ACTIVITIES OPTIONAL TOGGLE */}
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[9px] text-brand-gray uppercase font-bold mb-1">Entretenimiento</span>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={config.includeActivities ?? true} 
                        onChange={(e) => onConfigChange({ ...config, includeActivities: e.target.checked })} 
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-brand-nude/50 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                      <span className="ml-2 text-xs font-bold text-brand-brown">{config.includeActivities ?? true ? "Sí" : "Sin actividades"}</span>
                    </label>
                  </div>
                </div>

                {!(config.includeActivities ?? true) ? (
                  // No activities option card
                  <div className="bg-white p-6 rounded-xl border border-brand-beige/80 text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                      <Music className="w-8 h-8" />
                    </div>
                    <h4 className="font-serif-elegant font-bold text-[15px] text-brand-brown">
                      Recepción Pasiva Sutil Sin Entretenimientos Forzados
                    </h4>
                    <p className="text-xs text-brand-gray leading-relaxed max-w-md mx-auto">
                      Has desactivado las dinámicas activas de grupo. Tu evento fluirá de forma distendida enfocándose en la conversación y la música de fondo seleccionada. La coordinación de la locación mantendrá una atmósfera sutil con jazz instrumental o piano suave.
                    </p>
                    <div className="inline-block bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      ✓ Ideal para Celebraciones Íntimas e Intelectuales
                    </div>
                  </div>
                ) : (
                  // Activities recommendations grid
                  <div className="space-y-4">
                    <span className="text-[10px] bg-blue-50 border border-blue-100 text-blue-700 font-bold px-2 py-1 rounded">
                      Auditorio Recomendado: {(config.eventType === "Cumpleaños Infantil" || config.eventType === "Baby Shower") ? "Propuestas Infantiles de Alta Estimulación" : "Atmósfera para Jóvenes y Adultos de Elite"}
                    </span>

                    <div className="bg-white p-4 rounded-xl border border-brand-beige space-y-3">
                      <p className="text-xs font-bold text-brand-terracotta uppercase tracking-wider">Menú de Shows & Dinámicas Sugeridas:</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {[
                          { title: "🎹 Live Jazz & Saxo Solista", desc: "Música ambiental en directo de alta gama para recepciones y copas de gala.", provider: "Sax & Jazz Co." },
                          { title: "✨ Glitter Bar Neón Ecológico", desc: "Maquillaje de fantasía fina con purpurinas no tóxicas ecológicas y pedrería.", provider: "Glitter Sparkle" },
                          { title: "🃏 Casino Royale & Ruleta Ficticia", desc: "Set de blackjack y ruleta con croupiers profesionales para dinámicas divertidas.", provider: "Ficci Casino S.R.L." },
                          { title: "🎪 Animación Teatral Cuentacuentos", desc: "Animadoras con disfraces bordados y actuación para mantener viva la temática infantil.", provider: "Recreo Teatral" },
                          { title: "🎮 Gaming Zone Virtual", desc: "Estación multijugador equipada con 3 pantallas Full HD, PS5 y VR sets.", provider: "HyperZone" },
                          { title: "🍷 Sommelier & Cata de Vinos Boutique", desc: "Charla de maridaje guiada con vinos selectos de bodegas de autor de Mendoza.", provider: "Vinos de Garage" }
                        ].map(a => (
                          <div key={a.title} className="p-3 bg-brand-bg rounded-lg border border-brand-beige text-left">
                            <span className="block text-xs font-bold text-brand-brown">{a.title}</span>
                            <span className="block text-[10px] text-brand-gray mt-1 leading-tight">{a.desc}</span>
                            <span className="inline-block text-[8px] bg-white text-blue-600 border border-blue-100 font-semibold px-1 rounded mt-2 uppercase">Proveedor: {a.provider}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5. RESUMEN DE PROVEEDORES & PRESUPUESTO CENTRAL */}
            {activeTab === "resumen" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-serif-elegant font-bold text-brand-brown">
                    Resumen de Proveedores & Cotización Final
                  </h3>
                  <p className="text-xs text-brand-gray mt-1 leading-relaxed font-semibold">
                    Aquí tenés la conexión directa de tu cartilla personalizada con cada proveedor para tu catering, vajilla personalizada y decoración de autor.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Gastronomía Card */}
                  <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-bg pb-2 mb-2 gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                        <div>
                          <h4 className="text-xs font-bold uppercase text-brand-brown">{activeCuisine?.supplierName || "Proveedor Gastronómico recomendado"}</h4>
                          <span className="text-[10px] text-emerald-700 font-bold">Servicio: Catering Gourmet de Autor</span>
                        </div>
                      </div>
                      <a href={`tel:${activeCuisine?.supplierContact}`} className="text-[10px] font-mono bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded inline-flex items-center space-x-1 border border-blue-100">
                        <PhoneCall className="w-3 h-3" />
                        <span>Llamar: {activeCuisine?.supplierContact}</span>
                      </a>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-brand-brown mt-1">
                      <span>Catering {config.foodType || "Pastelería"} ({guests} cubiertos x ${costPerHead.toLocaleString()}):</span>
                      <strong className="text-emerald-700">${totalCateringCost.toLocaleString()}</strong>
                    </div>

                    {/* Plates summary thumbnail row */}
                    {itemizedDishes.length > 0 && (
                      <div className="mt-3 bg-brand-bg p-2 rounded-lg border border-brand-beige flex items-center space-x-2 overflow-x-auto">
                        <span className="text-[8.5px] font-bold text-brand-gray shrink-0 uppercase">Platos Pedidos:</span>
                        {itemizedDishes.map(d => (
                          <div key={d.name} className="flex items-center space-x-1.5 shrink-0 bg-white border px-2 py-1 rounded-sm">
                            <img src={d.image} alt={d.name} referrerPolicy="no-referrer" className="w-5 h-5 rounded-md object-cover" />
                            <span className="text-[9px] text-brand-brown font-semibold max-w-28 truncate">{d.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Tableware Card if Enabled */}
                  <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-bg pb-2 mb-2 gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                        <div>
                          <h4 className="text-xs font-bold uppercase text-brand-brown">Biodegradables del Plata Co.</h4>
                          <span className="text-[10px] text-brand-gray">Insignia: {config.vajillaEnabled ? `Diseño Personalizado "${config.vajillaName}"` : "Sin vajilla descartable"}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded border border-blue-100">
                        Contacto: +54 9 11 8899-7711
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-brand-brown mt-1">
                      <span>{config.vajillaEnabled ? `Pack Platos ${config.vajillaWithCups ? "& Vasos" : ""} Biodegradables (x ${guests} u.)` : "Vajilla fina y copelería tradicional del salón"}</span>
                      <strong className="text-emerald-700">{config.vajillaEnabled ? `$${(guests * 850).toLocaleString()}` : "Gratis (incluido en salón/catering)"}</strong>
                    </div>
                  </div>

                  {/* Ambient Decoration Card */}
                  <div className="bg-white p-4 rounded-xl border border-brand-beige shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-brand-bg pb-2 mb-2 gap-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                        <div>
                          <h4 className="text-xs font-bold uppercase text-brand-brown">Taller Estético Eventify</h4>
                          <span className="text-[10px] text-brand-gray">Ambientaciones e Iluminación Retro</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded border border-blue-100">
                        Contacto: Central Eventify
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-brand-brown mt-1">
                      <span>Ambientación temática completa con luces ({config.decorElements?.length || 0} módulos rústicos):</span>
                      <strong className="text-emerald-700">$95.000</strong>
                    </div>
                  </div>

                  {/* Grand total summary banner */}
                  <div className="bg-brand-brown p-4 rounded-xl text-white flex justify-between items-center">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-brand-gold font-bold">PRESUPUESTO ESTIMADO TOTAL</span>
                      <p className="text-[10px] text-brand-beige font-semibold">Toma en cuenta proveedores del selecto Marketplace unificado.</p>
                    </div>
                    <span className="text-2xl font-serif-elegant text-brand-gold font-bold">
                      ${(totalCateringCost + (config.vajillaEnabled ? guests * 850 : 0) + 95000).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* REALTIME VISUAL PREVIEW MOCKUP CANVAS - Right Side (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            <div className="bg-white rounded-2xl border border-brand-beige p-5 shadow-inner flex flex-col items-center">
              <span className="text-[9px] uppercase tracking-widest font-bold text-brand-terracotta px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-md mb-4 self-stretch text-center">
                {activeTab === "vajilla" && "Visualizador de Pruebas: Vajilla & Vasos"}
                {activeTab === "comida" && "Laboratorio Repostero: Diseño de Torta & Bocados"}
                {activeTab === "decoracion" && "Maqueta Holográfica: Ambientación & Estilo"}
                {activeTab === "actividades" && "Plan de Actividades: Agenda & Shows"}
                {activeTab === "resumen" && "Hoja de Ruta: Coordinación con Proveedores"}
              </span>

              {/* 1. VAJILLA PREVIEW */}
              {activeTab === "vajilla" && (
                <>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4 w-full">
                    {!(config.vajillaEnabled ?? true) ? (
                      // Traditional mode side-by-side
                      <>
                        {/* Traditional Plate representation */}
                        <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full shadow-lg border-[8px] border-slate-100 overflow-hidden flex items-center justify-center bg-white shrink-0">
                          {/* Gold-rim ring detail */}
                          <div className="absolute inset-1.5 rounded-full border border-[#D4AF37]"></div>
                          
                          {/* Traditional center layout */}
                          <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-white to-neutral-50 flex flex-col items-center justify-center p-2 text-center">
                            <Heart className="w-6 h-6 text-[#D4AF37] opacity-65 mb-1" />
                            <span className="text-[10px] font-serif-elegant font-bold text-neutral-900 uppercase tracking-wider">Catering de Autor</span>
                            <span className="text-[7.5px] text-[#D4AF37]/80 uppercase tracking-widest font-mono mt-0.5">Porcelana Fina</span>
                          </div>
                        </div>

                        {/* Traditional Crystal Goblet Glassware */}
                        {(config.vajillaWithCups ?? true) && (
                          <div className="flex flex-col items-center shrink-0">
                            <div className="w-16 h-36 relative flex flex-col items-center justify-end pb-1">
                              {/* Bowl */}
                              <div className="w-14 h-20 rounded-b-full border border-slate-300/50 bg-gradient-to-b from-white/10 to-slate-200/20 shadow-inner relative overflow-hidden backdrop-blur-[0.5px]">
                                <div className="absolute top-2 left-1 right-1 h-[1px] bg-slate-300/20" />
                                <div className="absolute inset-x-2.5 bottom-1 h-2 rounded-b-full bg-slate-300/30" />
                                <div className="absolute left-1.5 top-0 bottom-0 w-2 bg-white/20" />
                              </div>
                              {/* Stem */}
                              <div className="w-1.5 h-12 bg-slate-300/40" />
                              {/* Base */}
                              <div className="w-12 h-1.5 rounded-t-full bg-slate-300/40 border-t border-slate-400/20" />
                            </div>
                            <span className="text-[9px] uppercase tracking-wider font-bold text-brand-brown mt-1">Copa de Cristal</span>
                          </div>
                        )}
                      </>
                    ) : (
                      // Customizable mode side-by-side
                      (() => {
                        const styleKey = config.vajillaStyle || "Elegante";
                        const textColor = config.vajillaTextColor || "#5A4638";
                        
                        let styleDetails = {
                          titleClass: "font-serif text-[11px] font-extrabold tracking-widest uppercase",
                          subtitleClass: "text-[7.5px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-full mt-0.5 leading-none",
                          badgeBg: "bg-amber-50 border border-amber-100 text-amber-700",
                          iconContainerBg: "bg-amber-50 border border-amber-100 text-amber-600",
                          innerRing: <div className="absolute inset-1.5 rounded-full border border-amber-400/30"></div>,
                          icon: <Crown className="w-3.5 h-3.5" />
                        };

                        if (styleKey === "Niños") {
                          styleDetails = {
                            titleClass: "font-sans text-[11.5px] font-black tracking-normal uppercase",
                            subtitleClass: "text-[7.5px] font-extrabold uppercase px-1.5 py-0.5 rounded-xl mt-0.5 leading-none",
                            badgeBg: "bg-sky-50 border border-sky-100 text-sky-600",
                            iconContainerBg: "bg-pink-50 border border-pink-100 text-pink-500",
                            innerRing: <div className="absolute inset-2 rounded-full border-2 border-dashed border-pink-300/30"></div>,
                            icon: <Smile className="w-3.5 h-3.5" />
                          };
                        } else if (styleKey === "Moderno") {
                          styleDetails = {
                            titleClass: "font-mono text-[10px] font-bold tracking-widest uppercase",
                            subtitleClass: "text-[7px] font-bold tracking-widest px-1 py-0.5 mt-0.5 leading-none uppercase",
                            badgeBg: "bg-zinc-100 border border-zinc-200 text-zinc-700",
                            iconContainerBg: "bg-teal-50 border border-teal-100 text-teal-600",
                            innerRing: <div className="absolute inset-1 rounded-full border-2 border-double border-teal-400/20"></div>,
                            icon: <Sparkles className="w-3.5 h-3.5" />
                          };
                        } else if (styleKey === "Rústico") {
                          styleDetails = {
                            titleClass: "font-serif italic text-[11px] font-semibold",
                            subtitleClass: "text-[7.5px] font-medium tracking-wide px-1.5 py-0.5 mt-0.5 leading-none uppercase",
                            badgeBg: "bg-[#FAF7F2] border border-emerald-100 text-emerald-700",
                            iconContainerBg: "bg-emerald-50 border border-emerald-100 text-emerald-600",
                            innerRing: <div className="absolute inset-1.5 rounded-full border border-dashed border-emerald-700/15"></div>,
                            icon: <Leaf className="w-3.5 h-3.5" />
                          };
                        } else if (styleKey === "Minimalista") {
                          styleDetails = {
                            titleClass: "font-sans text-[10px] font-bold tracking-widest uppercase",
                            subtitleClass: "text-[7px] font-medium tracking-normal mt-0.5 leading-none uppercase",
                            badgeBg: "bg-white border border-neutral-100 text-neutral-500",
                            iconContainerBg: "bg-neutral-50 border border-neutral-100 text-neutral-500",
                            innerRing: <div className="absolute inset-1 rounded-full border border-neutral-100"></div>,
                            icon: <Circle className="w-2.5 h-2.5" />
                          };
                        }

                        return (
                          <>
                            {/* Customizable plate representation - HIGHLY REALISTIC PORCELAIN/BAMBOO DESIGN */}
                            <div 
                              className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full shadow-xl border-[10px] overflow-hidden flex items-center justify-center transition-all bg-white shrink-0" 
                              style={{ 
                                borderColor: config.vajillaColor || "#D8B7A3",
                                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), inset 0 2px 6px rgba(0,0,0,0.05)"
                              }}
                            >
                              {/* Outer ring detail representing ceramic indentation depth */}
                              <div className="absolute inset-1.5 rounded-full border border-dashed border-black/5"></div>
                              <div className="absolute inset-3 rounded-full border border-black/5 shadow-inner"></div>
                              {styleDetails.innerRing}
                              
                              {/* Glass / Specification Highlight Sheen Layer */}
                              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/25 pointer-events-none z-20"></div>
                              
                              {/* Material texture background and inner plate base */}
                              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#FAF7F2] to-white flex flex-col items-center justify-center p-3 text-center shadow-inner overflow-hidden">
                                
                                {/* Uploaded User Photo Overlay inside the plate with adjustable placement transforms */}
                                {config.vajillaUploadedImg ? (
                                  <div className="absolute inset-0 rounded-full overflow-hidden z-0">
                                    <img 
                                      src={config.vajillaUploadedImg} 
                                      alt="Uploaded motif override" 
                                      referrerPolicy="no-referrer"
                                      style={{
                                        transform: `translate(${config.vajillaImgX ?? 0}px, ${config.vajillaImgY ?? 0}px) scale(${config.vajillaImgScale ?? 1.0}) rotate(${config.vajillaImgRotate ?? 0}deg)`,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        opacity: "0.88"
                                      }}
                                      className="transition-none pointer-events-none" 
                                    />
                                  </div>
                                ) : (
                                  <div className="absolute inset-0 rounded-full opacity-5 bg-[radial-gradient(#C8A86B_1px,transparent_1px)] [background-size:12px_12px] z-0"></div>
                                )}

                                {/* Circular text logo or insignia info overlay */}
                                <div className="relative z-10 flex flex-col items-center bg-white/80 backdrop-blur-xs px-2.5 py-1.5 rounded-xl border border-black/5 shadow-xs max-w-[85%]">
                                  {/* Elegant custom icon */}
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mb-0.5 shrink-0 ${styleDetails.iconContainerBg}`}>
                                    {styleDetails.icon}
                                  </div>

                                  {/* Live name grab */}
                                  <h3 
                                    className={`truncate w-24 leading-tight ${styleDetails.titleClass}`}
                                    style={{ color: textColor }}
                                  >
                                    {config.vajillaName || config.hostName || "Sofía"}
                                  </h3>

                                  {/* Age badge */}
                                  {config.vajillaAge && (
                                    <span 
                                      className={`block ${styleDetails.subtitleClass} ${styleDetails.badgeBg}`}
                                      style={{ borderColor: textColor, color: textColor }}
                                    >
                                      {config.vajillaAge}
                                    </span>
                                  )}
                                </div>

                              </div>
                            </div>

                            {/* Customizable Glass/Cup representation alongside Plate! */}
                            {(config.vajillaWithCups ?? true) && (
                              <div className="flex flex-col items-center shrink-0">
                                <div 
                                  className="w-20 h-32 rounded-t-lg bg-[#FAF7F2] border-[4px] relative shadow-lg overflow-hidden flex flex-col justify-end pb-3 items-center" 
                                  style={{ 
                                    borderTopColor: config.vajillaColor || "#D8B7A3", 
                                    borderColor: "#E8DCCB",
                                    backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.03), transparent 15%, transparent 85%, rgba(0,0,0,0.03))`
                                  }}
                                >
                                  <div className="absolute top-1/3 left-0 right-0 h-[6px] bg-brand-beige/10" />
                                  
                                  {/* Cup sleeve logo representation */}
                                  <div className="bg-white/90 border-y border-black/5 py-1 px-1.5 w-full text-center shadow-xs">
                                    <span 
                                      className={`truncate max-w-[64px] block leading-tight ${styleDetails.titleClass}`}
                                      style={{ color: textColor }}
                                    >
                                      {config.vajillaName || config.hostName || "Sofía"}
                                    </span>
                                    {config.vajillaAge && (
                                      <span 
                                        className={`block leading-none mt-0.5 ${styleDetails.subtitleClass}`}
                                        style={{ color: textColor, background: "transparent", border: "none", padding: 0 }}
                                      >
                                        {config.vajillaAge}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <span className="text-[9px] uppercase tracking-wider font-bold text-brand-brown mt-2">Vaso de Polipapel</span>
                              </div>
                            )}
                          </>
                        );
                      })()
                    )}
                  </div>

                  {/* Informative text below mockup */}
                  <div className="flex items-center space-x-3 mt-2 bg-brand-bg/50 p-3 rounded-lg border border-brand-beige w-full text-left">
                    <div className="text-[10px] text-brand-gray flex-1 leading-tight">
                      {!(config.vajillaEnabled ?? true) ? (
                        <span>
                          <strong>Vajilla tradicional:</strong> Incluye platos finos de porcelana con cubiertos de acero satinado pesado y copas de cristal importado, provistos por el catering de etiqueta.
                        </span>
                      ) : (
                        <span>
                          <strong>Vajilla y vasos personalizados:</strong> Coordinados armónicamente con la paleta elegida. Impresos con tintas sanitarias ecológicas no tóxicas de alta definición para tu evento.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Reset button */}
                  {(config.vajillaEnabled ?? true) && config.vajillaUploadedImg && (
                    <button 
                      onClick={() => onConfigChange({ ...config, vajillaUploadedImg: null })}
                      className="mt-3 text-[10px] text-red-500 underline hover:text-red-700 cursor-pointer text-center"
                    >
                      Remover fotografía y usar estilo predeterminado
                    </button>
                  )}
                </>
              )}

              {/* 2. DYNAMIC REALISTIC TIERED CAKE PREVIEW */}
              {activeTab === "comida" && (
                <div className="flex flex-col items-center justify-center p-2 py-4 self-stretch min-h-[300px] w-full">
                  {config.includeCake ?? true ? (
                    <div className="flex flex-col items-center relative mb-4">
                      {/* Topper label */}
                      <div className="flex space-x-1 mb-2 animate-bounce">
                        <span className="text-sm">🍒</span>
                        <span className="text-sm">✨</span>
                        <span className="text-sm">🍒</span>
                      </div>

                      {/* Stack tiers */}
                      <div className="flex flex-col items-center space-y-0.5 relative z-10">
                        {/* Tier 3 if Premium */}
                        {(config.cakeTiers ?? 2) >= 3 && (
                          <div 
                            className="h-9 w-24 rounded-t-lg shadow-sm border-2 border-black/5 relative flex items-center justify-center"
                            style={{ backgroundColor: config.cakeFrostingColor || "#FAF7F2" }}
                          >
                            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/30 rounded-b-sm"></div>
                            <span className="text-[9px] font-semibold text-black/35 uppercase tracking-widest">Premium</span>
                          </div>
                        )}

                        {/* Tier 2 if 2 or more */}
                        {(config.cakeTiers ?? 2) >= 2 && (
                          <div 
                            className="h-11 w-32 rounded-t-md shadow-md border-2 border-black/5 relative flex items-center justify-center"
                            style={{ backgroundColor: config.cakeFrostingColor || "#FAF7F2" }}
                          >
                            {/* Drips or pearls details */}
                            <div className="absolute inset-x-0 bottom-0 h-1 flex justify-around px-2">
                              {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/60"></div>)}
                            </div>
                            <span className="text-xs font-serif italic text-black/35 font-bold">{config.hostName || "Sofía"}</span>
                          </div>
                        )}

                        {/* Base tier */}
                        <div 
                          className="h-14 w-40 rounded-t-md shadow-lg border-2 border-black/5 relative flex items-center justify-center"
                          style={{ backgroundColor: config.cakeFrostingColor || "#FAF7F2" }}
                        >
                          <div className="absolute inset-x-0 bottom-0 h-1.5 flex justify-around px-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <div key={i} className="w-1.5 h-1.5 bg-white/50 rounded-full"></div>)}
                          </div>
                          <span className="text-[10px] font-mono font-bold tracking-widest text-[#4A2F25] drop-shadow-xs">
                            {config.theme ? config.theme.toUpperCase().split(" ")[0] : "EVENTO"}
                          </span>
                        </div>
                      </div>

                      {/* Stand Pedestal */}
                      <div className="w-48 h-3 bg-neutral-200 border-b border-neutral-300 rounded-lg shadow-md relative -mt-0.5">
                        <div className="w-12 h-6 bg-neutral-300/80 mx-auto -mt-0.5 rounded-b-md"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-6 bg-neutral-50 rounded-xl border border-dashed border-brand-beige mb-4 w-full">
                      <span className="text-3xl block">🚫🎂</span>
                      <h5 className="font-bold text-xs text-brand-brown mt-2">Sin Torta Principal</h5>
                      <p className="text-[10px] text-brand-gray mt-1 leading-relaxed">Has decidido omitir la torta oficial para esta reunión. No se sumará ningún cargo en la mesa dulce.</p>
                    </div>
                  )}

                  {/* Plates selected summary */}
                  <div className="bg-brand-bg/50 p-3 rounded-xl border border-brand-beige w-full text-left space-y-1.5">
                    <h5 className="text-[9px] font-bold uppercase text-brand-terracotta tracking-wider">Detalle del Sabor y Alimentos</h5>
                    <ul className="text-[10.5px] text-brand-brown/90 space-y-1 divide-y divide-brand-beige/40">
                      <li className="pb-1">🍽️ <strong className="font-semibold">{config.foodType || "Catering Personalizado"}</strong></li>
                      {config.selectedFoodItems?.length ? (
                        config.selectedFoodItems.slice(0, 3).map((f: string) => (
                          <li key={f} className="pt-1 flex items-center justify-between text-[10px] text-brand-gray">
                            <span className="truncate pr-1">{f}</span>
                            <span className="text-[9px] text-emerald-700 font-bold shrink-0">Seleccionado</span>
                          </li>
                        ))
                      ) : (
                        <li className="pt-1 text-xs italic text-brand-gray">Sin platos seleccionados todavía en Menú.</li>
                      )}
                      
                      {config.selectedSweetTableItems?.length ? (
                        <li className="pt-1.5">
                          <span className="block text-[9px] font-bold text-brand-brown uppercase mb-0.5">Mesa Dulce:</span>
                          <span className="text-[10px] text-brand-gray leading-tight block truncate">
                            {config.selectedSweetTableItems.join(", ")}
                          </span>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                </div>
              )}

              {/* 3. COHESIVE BACKDROP & DECOR PREVIEW */}
              {activeTab === "decoracion" && (
                <div className="flex flex-col items-center justify-center p-2 py-4 self-stretch min-h-[300px] w-full">
                  {(() => {
                    const isRusticWood = config.decorElements?.some(e => e.toLowerCase().includes("madera") || e.toLowerCase().includes("rústica"));
                    const themeColor1 = config.colors?.[0] || "#D8B7A3";
                    const themeColor2 = config.colors?.[1] || "#FAF7F2";
                    const themeColor3 = config.colors?.[2] || "#B9826B";

                    return (
                      <div className="relative w-64 h-52 flex flex-col items-center justify-end mb-4">
                        {/* Micro Led String */}
                        {config.decorElements?.some(e => e.toLowerCase().includes("microled") || e.toLowerCase().includes("luz")) && (
                          <div className="absolute top-2 left-6 right-6 h-4 flex justify-between z-10 pointer-events-none">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                              <div 
                                key={i} 
                                className="w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_6px_#fde047] animate-pulse"
                                style={{ animationDelay: `${i * 200}ms` }}
                              ></div>
                            ))}
                          </div>
                        )}

                        {/* Backdrops render */}
                        {isRusticWood ? (
                          <div className="w-40 h-40 border-t-[8px] border-x-[8px] rounded-t-lg border-amber-800 bg-[#FAF9FF] relative shadow-lg flex flex-col items-center justify-center p-3">
                            <div className="absolute -bottom-1 w-44 h-2.5 bg-amber-900 border-b border-amber-950 rounded"></div>
                            
                            <div className="relative z-10 bg-white/95 p-2 rounded border border-amber-800/10 text-center shadow-2xs max-w-[90%]">
                              <span className="block text-[10px] font-serif-elegant font-bold text-amber-950 uppercase tracking-widest leading-none">
                                {config.hostName || "Sofía"}
                              </span>
                              <span className="block text-[7px] font-mono text-amber-600 tracking-wider mt-1 uppercase">
                                {config.eventType}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div 
                            className="w-40 h-40 rounded-full border-4 shadow-xl relative flex flex-col items-center justify-center p-3 overflow-hidden"
                            style={{ 
                              borderColor: themeColor1, 
                              background: `linear-gradient(135deg, ${themeColor2} 0%, ${themeColor3} 100%)` 
                            }}
                          >
                            <div className="absolute inset-0 bg-white/10 z-0"></div>

                            {/* Neon plate */}
                            <div className="relative z-10 bg-slate-900/90 p-2.5 rounded border border-white/15 text-center shadow">
                              <span className="block text-[10.5px] font-bold text-pink-400 tracking-wider uppercase drop-shadow-[0_0_3px_#f472b6]">
                                {config.hostName || "Sofía"}
                              </span>
                              <span className="block text-[7px] font-mono font-extrabold text-cyan-300 tracking-widest leading-none mt-1 uppercase drop-shadow-[0_0_3px_#22d3ee]">
                                ✦ CELEBRATION ✦
                              </span>
                            </div>

                            {/* Side balloons decoration */}
                            <div className="absolute -bottom-1 -left-1 w-10 h-10 flex flex-wrap content-center justify-center z-0">
                              <div className="w-4.5 h-4.5 rounded-full -m-0.5 shadow-2xs" style={{ backgroundColor: themeColor1 }}></div>
                              <div className="w-4 h-4 rounded-full -m-0.5 shadow-2xs" style={{ backgroundColor: themeColor3 }}></div>
                            </div>
                            <div className="absolute -top-1 -right-1 w-10 h-10 flex flex-wrap content-center justify-center z-0">
                              <div className="w-4.5 h-4.5 rounded-full -m-0.5 shadow-2xs" style={{ backgroundColor: themeColor2 }}></div>
                              <div className="w-4 h-4 rounded-full -m-0.5 shadow-2xs" style={{ backgroundColor: themeColor1 }}></div>
                            </div>
                          </div>
                        )}

                        {/* Micro vase setup on the floor */}
                        <div className="absolute bottom-0 right-3 w-8 h-10 flex flex-col items-center justify-end z-10">
                          <div className="w-3.5 h-4.5 bg-sky-50/50 border border-sky-200 rounded-b-sm shadow-3xs relative">
                            <div className="absolute -top-3.5 -left-1.5 right-1.5 flex justify-center space-x-0.5">
                              <span className="text-[8px]">🌿</span>
                              <span className="text-[8px]">🌸</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Summary of modules */}
                  <div className="bg-brand-bg/50 p-3 rounded-xl border border-brand-beige w-full text-left space-y-1">
                    <h5 className="text-[9px] font-bold uppercase text-brand-terracotta tracking-wider">Módulos Decorativos Activos</h5>
                    <div className="flex flex-wrap gap-1">
                      {config.decorElements?.length ? (
                        config.decorElements.map(e => (
                          <span key={e} className="text-[8.5px] px-1.5 py-0.5 bg-white border border-brand-beige text-brand-brown font-semibold rounded shadow-3xs">
                            ✓ {e}
                          </span>
                        ))
                      ) : (
                        <span className="text-[9px] italic text-brand-gray">Estilo básico tradicional.</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. CHRONOGRAM AND ACTIVITIES TIMELINE PREVIEW */}
              {activeTab === "actividades" && (
                <div className="flex flex-col items-center justify-center p-2 py-4 self-stretch min-h-[300px] w-full">
                  <div className="w-full bg-[#FAF9FF] p-4 rounded-xl border border-brand-beige flex flex-col space-y-3.5 text-left">
                    <div className="flex items-center justify-between border-b border-brand-beige pb-1.5">
                      <span className="text-[9.5px] font-bold text-brand-brown uppercase tracking-wider">⏱️ Agenda del Festejo</span>
                      <span className="text-[8.5px] font-mono bg-blue-50 text-blue-600 font-bold px-1 py-0.5 rounded border border-blue-100">Planificador</span>
                    </div>

                    <div className="space-y-3 pl-3 border-l-2 border-brand-gold relative">
                      <div className="relative">
                        <div className="absolute -left-[16px] top-1 w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        <p className="text-[9px] font-bold text-brand-brown leading-none">18:00 Hs · APERTURA & BIENVENIDA</p>
                        <p className="text-[8px] text-brand-gray leading-tight mt-0.5">Apertura del espacio de té corporativo en {config.location || "Palermo"}.</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[16px] top-1 w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        <p className="text-[9px] font-bold text-brand-brown leading-none">19:30 Hs · BANQUETE GOURMET SALADO</p>
                        <p className="text-[8px] text-brand-gray leading-tight mt-0.5">Catering de {config.foodType || "Catering de Gala"}. Platos servidos calientes.</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[16px] top-1 w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        <p className="text-[9px] font-bold text-brand-brown leading-none">21:00 Hs · SHOW & EVENTO ACTIVO</p>
                        <p className="text-[8px] text-brand-gray leading-tight mt-0.5">
                          {config.includeActivities ?? true 
                            ? "Inicio de glitter bar personalizado o espectáculos de música." 
                            : "Ambientación pasiva de jazz y copa cordial."}
                        </p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[16px] top-1 w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        <p className="text-[9px] font-bold text-brand-brown leading-none">22:30 Hs · TORTA & SOPLO DE VELAS</p>
                        <p className="text-[8px] text-brand-gray leading-tight mt-0.5">
                          Torta {config.includeCake ?? true ? `(${config.cakeTiers || 2} Pisos)` : "de Buffet dulce"} y copa de brindis.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. SUMMARY AND WHATSAPP COORDINATION BUTTON */}
              {activeTab === "resumen" && (
                <div className="flex flex-col items-center justify-center p-2 py-4 self-stretch min-h-[300px] w-full text-center">
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl w-full text-center space-y-3.5 shadow-xs">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-600">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-emerald-900 uppercase">¡Festejo Sincronizado Exitosamente!</h5>
                      <p className="text-[9.5px] text-emerald-700/90 leading-relaxed mt-0.5">
                        La de colores y los platos salados de {config.foodType} rimarán cromáticamente con la decoración.
                      </p>
                    </div>

                    <div className="pt-1">
                      <span className="block text-[8.5px] font-bold uppercase text-brand-gray mb-1.5">Conectar vía WhatsApp de inmediato:</span>
                      <a 
                        href={`https://wa.me/5491134567891?text=${encodeURIComponent(
                          `¡Hola, Catering Ambrosia! Quisiera formalizar una consulta de cotatización por Eventify para mi celebración de tipo ${config.eventType}. Detalles coordinados:\n- Invitados: ${guests} personas\n- Tipo de Comida: ${config.foodType}\n- Platos seleccionados: ${config.selectedFoodItems?.join(", ")}\n- Torta personalizada: ${config.includeCake ? `De ${config.cakeTiers} pisos` : "No"}\n- Temática unificada: ${config.theme}\n¡Aguardamos su contacto!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg tracking-wider uppercase block text-center shadow transition-all hover:scale-[1.01] cursor-pointer"
                      >
                        💬 Enviar Planilla a Proveedor
                      </a>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
