import React, { useState, useEffect } from "react";
import { THEMES_INFO } from "./data";
import { EventConfigInput } from "./types";
import { 
  Camera, 
  RefreshCw, 
  Layers, 
  Check, 
  Sparkles, 
  Type, 
  Flower, 
  Heart, 
  Eye, 
  SlidersHorizontal 
} from "lucide-react";

interface VisualWorkspaceProps {
  config: EventConfigInput;
  onConfigChange: (config: EventConfigInput) => void;
}

export default function VisualWorkspace({ config, onConfigChange }: VisualWorkspaceProps) {
  // Read synced values reactively from global coordinates
  const selectedAmbient = config.ambientType || "jardin";
  const setSelectedAmbient = (val: "jardin" | "living" | "terraza" | "salon" | "mesa") => {
    onConfigChange({ ...config, ambientType: val });
  };

  const selectedTheme = config.theme || "Flores Silvestres Boho";
  const density = config.density || "intermedio";
  const setDensity = (val: "básico" | "intermedio" | "premium") => {
    onConfigChange({ ...config, density: val });
  };

  const tableclothStyle = config.tableclothStyle || "liso";
  const setTableclothStyle = (val: "liso" | "plisado" | "rustico" | "camino") => {
    onConfigChange({ ...config, tableclothStyle: val });
  };

  const showBalloons = config.showBalloons ?? true;
  const setShowBalloons = (val: boolean) => {
    onConfigChange({ ...config, showBalloons: val });
  };

  const showLights = config.showLights ?? true;
  const setShowLights = (val: boolean) => {
    onConfigChange({ ...config, showLights: val });
  };

  const showFlowers = config.showFlowers ?? true;
  const setShowFlowers = (val: boolean) => {
    onConfigChange({ ...config, showFlowers: val });
  };

  const customColors = config.colors || ["#D8B7A3", "#C8A86B", "#FAF7F2"];
  const cakeTiers = config.cakeTiers ?? 2;
  const cakeFrostingColor = config.cakeFrostingColor || customColors[2] || "#FAF7F2";

  const [isGenerating, setIsGenerating] = useState(false);
  const [backdropText, setBackdropText] = useState("");
  const [userUploadedRoom, setUserUploadedRoom] = useState<string | null>(null);

  // AI Image Generation states
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [aiWarning, setAiWarning] = useState<string | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const ambientsName = {
    jardin: "Jardín Campestre de Ensueño",
    living: "Galería Semicubierta de Madera",
    terraza: "Terraza Urbana de Autor",
    salon: "Salón de Gala Exclusivo",
    mesa: "Mesa Dulce Compacta de Autor"
  };

  // Keep backdrop text synchronized on host name changes
  useEffect(() => {
    if (config) {
      setBackdropText(`Feliz Cumple ${config.hostName || "Sofía"}`);
    }
  }, [config.hostName]);

  const handleRoomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUserUploadedRoom(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTriggerGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 900);
  };

  const getFallbackImageForLocalState = (ambient: string) => {
    if (ambient === "jardin") return "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=1200";
    if (ambient === "living") return "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200";
    if (ambient === "terraza") return "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200";
    if (ambient === "salon") return "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200";
    return "https://images.unsplash.com/photo-1517263904008-797480d25147?auto=format&fit=crop&q=80&w=1200";
  };

  const handleGenerateAIVisualization = async () => {
    try {
      setIsGeneratingAI(true);
      setAiWarning(null);

      const colorDesc = customColors.length > 0 ? customColors.join(", ") : "elegant golden and pastel shades";
      const balloonsDesc = showBalloons ? "lush organic balloon arches and clusters in matching theme colors," : "";
      const lightsDesc = showLights ? "magical twinkling string lights and fairy lights overhead," : "";
      const flowersDesc = showFlowers ? "premium fresh seasonal floral arrangements and centerpieces on the tables," : "";
      const locationDesc = ambientsName[selectedAmbient as keyof typeof ambientsName] || selectedAmbient;

      const prompt = `A highly realistic, luxurious, photorealistic, and elegant photo of a high-end social event decoration at ${locationDesc}. The event theme is '${selectedTheme}'. The venue decoration beautifully integrates the color palette: ${colorDesc}. Features included: ${balloonsDesc} ${lightsDesc} ${flowersDesc} and a refined personalized signage plate that says "${backdropText.toUpperCase() || 'HAPPY CELEBRATION'}". The main table is exquisitely dressed in style "${tableclothStyle}" style, decorations scale is "${density}". Clear natural soft editorial illumination, beautiful bokeh, magazine portfolio quality.`;

      console.log("Generating visual representation with OpenAI Image API (gpt-image-2)...");
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error(`La llamada en el servidor falló (${response.status})`);
      }

      const data = await response.json();
      if (data.warning) {
        setAiWarning(data.warning);
      }
      if (data.imageUrl) {
        setGeneratedImageUrl(data.imageUrl);
      } else {
        throw new Error("No se devolvió ninguna URL de imagen válida.");
      }
    } catch (err: any) {
      console.error("AI Generation Error:", err);
      setAiWarning(`Error al generar la imagen: ${err.message || err}. Mostrando visualización alternativa de alta calidad.`);
      setGeneratedImageUrl(getFallbackImageForLocalState(selectedAmbient));
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <section id="visualizador-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-bg relative overflow-hidden">
      
      {/* Subtle organic light blobs for high-end ambient glow */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[450px] [height:450px] bg-brand-beige/25 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase block mb-3">
            HERRAMIENTA PROFESIONAL EN VIVO
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Maqueta Visual Interactiva
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-sm text-brand-gray leading-relaxed">
            Revisá de manera transparente cómo interactúan tus elecciones. Podés cambiar el escenario de fondo, alterar el estilo del mantel o activar arreglos naturales de estación sobre la marcha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
          
          {/* Controls Panel - Left side (spanning 4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-brand-beige shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Sync check indicator */}
              <div className="flex items-center justify-between border-b border-brand-bg pb-3">
                <h3 className="text-sm font-bold text-brand-brown flex items-center space-x-2 uppercase tracking-wide">
                  <SlidersHorizontal className="text-blue-600 w-4 h-4" />
                  <span>Personalizar Escenario</span>
                </h3>
                <span className="bg-blue-600 text-white text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase">
                  Sincronizado
                </span>
              </div>

              {/* Step 1: Ambient Selector / Custom space uploader */}
              <div>
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown mb-2.5">
                  1. Escenario de Fondo
                </label>
                
                {/* Subir foto propia */}
                <div className="text-left">
                  <label className="flex flex-col items-center justify-center space-y-2.5 py-6 px-4 bg-blue-50/40 border-2 border-dashed border-blue-200 hover:border-blue-500 rounded-xl text-xs text-blue-800 cursor-pointer transition-all hover:bg-blue-50/60 font-semibold group shadow-3xs">
                    <Camera className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-center font-bold tracking-wide uppercase text-[10px]">
                      {userUploadedRoom ? "✓ Foto Cargada" : "Subí foto de tu espacio"}
                    </span>
                    <span className="text-[9.5px] text-brand-gray font-normal text-center leading-relaxed">
                      {userUploadedRoom 
                        ? "Proyección activa sobre tu imagen. Haz click para cambiar la foto si lo deseas." 
                        : "Proyectá tu puesta directamente sobre el espacio real donde transcurrirá el evento."}
                    </span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleRoomUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>

              {/* Step 2: Custom Backdrop text & details */}
              <div className="space-y-3.5 border-t border-brand-bg pt-4">
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown">
                  2. Cartel de Fondo & Componentes
                </label>

                {/* Cartel colgante text input */}
                <div>
                  <span className="block text-[8.5px] text-brand-gray mb-1 uppercase font-bold">Leyenda del Cartel Colgante:</span>
                  <div className="relative">
                    <input
                      type="text"
                      value={backdropText}
                      onChange={(e) => setBackdropText(e.target.value)}
                      maxLength={25}
                      placeholder="Ej: Feliz Cumple, Sofía"
                      className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 pr-7 focus:outline-none focus:border-blue-600 font-semibold"
                    />
                    <Type className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-brand-gray/60" />
                  </div>
                </div>

                {/* Subtítulo / Temática del Fondo input */}
                <div>
                  <span className="block text-[8.5px] text-brand-gray mb-1 uppercase font-bold">Subtítulo / Temática del Fondo:</span>
                  <div className="relative">
                    <input
                      type="text"
                      value={selectedTheme}
                      onChange={(e) => {
                        onConfigChange({ ...config, theme: e.target.value });
                      }}
                      maxLength={30}
                      placeholder="Ej: Flores Silvestres Boho"
                      className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 pr-7 focus:outline-none focus:border-blue-600 font-semibold"
                    />
                    <Sparkles className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-brand-gray/60 cursor-pointer text-brand-terracotta" />
                  </div>
                </div>

                {/* Toggles items in mockup */}
                <div>
                  <span className="block text-[8.5px] text-brand-gray mb-1.5 uppercase font-bold">Encender / Apagar Elementos:</span>
                  <div className="grid grid-cols-3 gap-1.5 text-[9px] text-brand-brown font-bold uppercase">
                    <button
                      onClick={() => setShowBalloons(!showBalloons)}
                      className={`py-1.5 px-1 rounded border text-center transition-all cursor-pointer ${showBalloons ? "bg-blue-50 border-blue-500 text-blue-700 font-bold" : "bg-white border-brand-beige text-brand-gray"}`}
                    >
                      🎈 Globos: {showBalloons ? "SÍ" : "NO"}
                    </button>
                    <button
                      onClick={() => setShowLights(!showLights)}
                      className={`py-1.5 px-1 rounded border text-center transition-all cursor-pointer ${showLights ? "bg-blue-50 border-blue-500 text-blue-700 font-bold" : "bg-white border-brand-beige text-brand-gray"}`}
                    >
                      💡 Luces: {showLights ? "SÍ" : "NO"}
                    </button>
                    <button
                      onClick={() => setShowFlowers(!showFlowers)}
                      className={`py-1.5 px-1 rounded border text-center transition-all cursor-pointer ${showFlowers ? "bg-blue-50 border-blue-500 text-blue-700 font-bold" : "bg-white border-brand-beige text-brand-gray"}`}
                    >
                      🌸 Flores: {showFlowers ? "SÍ" : "NO"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Linen / Tablecloth option */}
              <div className="space-y-3.5 border-t border-brand-bg pt-4">
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown">
                  3. Mantel de Mesa & Ensamble Rústico
                </label>

                <div>
                  <span className="block text-[8.5px] text-brand-gray mb-1 uppercase font-bold">Textura eHilado del Mantel:</span>
                  <select
                    value={tableclothStyle}
                    onChange={(e) => setTableclothStyle(e.target.value as any)}
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-blue-600 font-semibold"
                  >
                    <option value="liso">Mantel de Lino Liso Flotante</option>
                    <option value="plisado">Mantel de Satén Plisado Ceremonial</option>
                    <option value="rustico">Lino Rústico Texturado con Tassels</option>
                    <option value="camino">Mesa de Madera Pura con Camino de Guipur</option>
                  </select>
                </div>
              </div>

              {/* Step 4: Scale/Density */}
              <div className="border-t border-brand-bg pt-4 space-y-2">
                <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown">
                  4. Escala de Arreglos Florales & Guirnaldas
                </label>
                <div className="grid grid-cols-3 gap-1 bg-brand-bg p-0.5 rounded border border-brand-beige">
                  {[
                    { id: "básico", label: "Sutil" },
                    { id: "intermedio", label: "Intermedio" },
                    { id: "premium", label: "Imponente" }
                  ].map((den) => (
                    <button
                      key={den.id}
                      onClick={() => setDensity(den.id as any)}
                      className={`py-1.5 text-[9px] font-bold uppercase rounded transition-all cursor-pointer ${
                        density === den.id
                          ? "bg-blue-600 text-white shadow-xs"
                          : "text-brand-brown/70 hover:bg-brand-beige/35"
                      }`}
                    >
                      {den.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Render Area Canvas - Right side (spanning 8 cols) */}
          <div className="lg:col-span-8 bg-white border border-brand-beige rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between relative min-h-[500px]">
            
            {/* REALISTIC HIGH-FIDELITY BACKDROP IMAGE (92% OPACITY) */}
            <div className="absolute inset-0 z-0 bg-brand-brown/5 overflow-hidden flex items-center justify-center transition-all duration-300">
              {userUploadedRoom ? (
                <img 
                  src={userUploadedRoom} 
                  alt="My custom space" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-95 filter saturate-[0.95]" 
                />
              ) : selectedAmbient === "jardin" ? (
                <img 
                  src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fondo jardín campestre" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300" 
                />
              ) : selectedAmbient === "living" ? (
                <img 
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fondo galería de madera" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300" 
                />
              ) : selectedAmbient === "terraza" ? (
                <img 
                  src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fondo terraza urbana" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300" 
                />
              ) : selectedAmbient === "salon" ? (
                <img 
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fondo salón exclusivo" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300" 
                />
              ) : (
                <img 
                  src="https://images.unsplash.com/photo-1517263904008-797480d25147?auto=format&fit=crop&q=80&w=1200" 
                  alt="Fondo mesa dulce" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 transition-opacity duration-300" 
                />
              )}

              {/* Sophisticated high-contrast color dynamic overlay matching active palette */}
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply z-1 pointer-events-none"></div>
              <div 
                className="absolute inset-0 z-2 opacity-15 pointer-events-none transition-colors duration-500" 
                style={{ backgroundColor: customColors[0] }} 
              />
            </div>

            {/* INTERACTIVE COMPOSITING CANVAS OVERLAY (SVG PARAMETRIC DRAWINGS) */}
            <div className="relative w-full h-full min-h-[420px] z-10 flex items-center justify-center p-4 select-none">
              
              {isGenerating ? (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center space-y-3 z-30 transition-all">
                  <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#153488]">Mezclando capas de render digital...</span>
                </div>
              ) : null}

              {isGeneratingAI ? (
                <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center space-y-4 z-40 transition-all text-white">
                  <div className="w-9 h-9 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="text-center space-y-1.5 px-6">
                    <span className="text-xs font-black uppercase tracking-widest text-indigo-300 block">Generando Visualización</span>
                    <span className="text-[10px] text-slate-400 block max-w-md mx-auto leading-relaxed">Conectando con OpenAI Images API usando el modelo gpt-image-2 para proyectar tu configuración a un plano fotográfico digital...</span>
                  </div>
                </div>
              ) : null}

              {aiWarning && (
                <div className="absolute top-4 left-4 right-4 z-50 bg-amber-500 border border-amber-600 text-slate-950 font-semibold text-[11px] p-3 rounded-xl shadow-xl flex items-start space-x-2.5 backdrop-blur-md leading-relaxed">
                  <span className="text-sm shrink-0">💡</span>
                  <div className="flex-1 text-left">
                    <strong className="font-bold">Nota del Sistema:</strong> {aiWarning}
                  </div>
                  <button 
                    onClick={() => setAiWarning(null)}
                    className="font-bold hover:text-amber-900 text-[10px] px-1.5 py-0.5 cursor-pointer uppercase shrink-0 bg-white/20 hover:bg-white/30 rounded"
                  >
                    Entendido
                  </button>
                </div>
              )}

              {generatedImageUrl && (
                <div className="absolute inset-0 z-30 bg-slate-950 overflow-hidden flex flex-col justify-between animate-fade-in text-white rounded-xl">
                  {/* AI Image display */}
                  <div className="relative flex-1 w-full h-full flex items-center justify-center p-4 bg-slate-950">
                    <img
                      src={generatedImageUrl}
                      alt="Visualización digital generada por IA"
                      referrerPolicy="no-referrer"
                      className="max-h-[340px] max-w-full object-contain rounded-lg shadow-2xl transition-all duration-300 hover:scale-[1.01]"
                    />
                    
                    {/* Glassy spec info overlay */}
                    <div className="absolute bottom-4 left-4 right-4 bg-slate-900/95 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center justify-between text-left">
                      <div className="flex-1 min-w-0 pr-4">
                        <span className="text-[8px] uppercase font-black tracking-widest text-indigo-400 block mb-0.5">VISTA DIGITAL: OPENAI gpt-image-2</span>
                        <p className="text-[11px] text-white font-medium leading-tight truncate">
                          Temática: {selectedTheme} · Escenario: {ambientsName[selectedAmbient as keyof typeof ambientsName] || selectedAmbient}
                        </p>
                      </div>
                      <button 
                        onClick={() => setGeneratedImageUrl(null)}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 hover:text-white border border-transparent text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-md shrink-0"
                      >
                        Editar Maqueta
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DYNAMIC COMPOSITION OVERLAY */}
              <svg viewBox="0 0 800 500" className="w-full h-full max-h-[420px] drop-shadow-md relative z-10">
                
                {/* 1. CEILING LIGHT BALLOONS TRIAL AND GARLAND */}
                {showLights && (
                  <g id="interactive-light-strings">
                    {/* Basic/Low density light string */}
                    <path d="M 50 80 Q 400 160 750 80" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="1.5" opacity="0.6" />
                    <circle cx="150" cy="100" r="5" fill="#FFF" filter="drop-shadow(0px 0px 4px rgba(255,234,167,0.8))" />
                    <circle cx="280" cy="120" r="5" fill="#FFF" filter="drop-shadow(0px 0px 4px rgba(255,234,167,0.8))" />
                    <circle cx="400" cy="125" r="5" fill="#FFF" filter="drop-shadow(0px 0px 4px rgba(255,234,167,0.8))" />
                    <circle cx="520" cy="120" r="5" fill="#FFF" filter="drop-shadow(0px 0px 4px rgba(255,234,167,0.8))" />
                    <circle cx="650" cy="100" r="5" fill="#FFF" filter="drop-shadow(0px 0px 4px rgba(255,234,167,0.8))" />

                    {/* Intermediate has a nice hanging swag additional string */}
                    {(density === "intermedio" || density === "premium") && (
                      <g>
                        <path d="M 50 110 Q 400 200 750 110" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="2" />
                        <circle cx="100" cy="115" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                        <circle cx="220" cy="148" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                        <circle cx="340" cy="168" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                        <circle cx="460" cy="168" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                        <circle cx="580" cy="148" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                        <circle cx="700" cy="115" r="6" fill="#FFEAA7" filter="drop-shadow(0px 0px 6px rgba(255,234,167,1))" />
                      </g>
                    )}

                    {/* Premium / Imponente density gets magical vertical light rain (cortina de luces) */}
                    {density === "premium" && (
                      <g opacity="0.9">
                        <path d="M 120 110 L 120 280" stroke="#FFF" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
                        <circle cx="120" cy="150" r="4" fill="#FFEAA7" />
                        <circle cx="120" cy="210" r="4" fill="#FFEAA7" />
                        <circle cx="120" cy="270" r="4" fill="#FFEAA7" />

                        <path d="M 200 135 L 200 310" stroke="#FFF" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
                        <circle cx="200" cy="180" r="4" fill="#FFEAA7" />
                        <circle cx="200" cy="240" r="4" fill="#FFEAA7" />
                        <circle cx="200" cy="300" r="4" fill="#FFEAA7" />

                        <path d="M 600 135 L 600 320" stroke="#FFF" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
                        <circle cx="600" cy="170" r="4" fill="#FFEAA7" />
                        <circle cx="600" cy="230" r="4" fill="#FFEAA7" />
                        <circle cx="600" cy="290" r="4" fill="#FFEAA7" />

                        <path d="M 680 110 L 680 280" stroke="#FFF" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
                        <circle cx="680" cy="160" r="4" fill="#FFEAA7" />
                        <circle cx="680" cy="210" r="4" fill="#FFEAA7" />
                        <circle cx="680" cy="260" r="4" fill="#FFEAA7" />

                        {/* Floating star particles */}
                        <path d="M 180 80 L 183 88 L 191 88 L 185 93 L 187 101 L 180 96 L 173 101 L 175 93 L 169 88 L 177 88 Z" fill="#FFEAA7" opacity="0.7" />
                        <path d="M 620 70 L 623 75 L 629 75 L 624 79 L 626 85 L 620 81 L 614 85 L 616 79 L 611 75 L 617 75 Z" fill="#FFEAA7" opacity="0.7" />
                        <path d="M 400 65 L 402 69 L 407 69 L 403 72 L 405 77 L 400 74 L 395 77 L 397 72 L 393 69 L 398 69 Z" fill="#FFEAA7" opacity="0.8" />
                      </g>
                    )}
                  </g>
                )}

                {/* 2. DYNAMIC FOCAL BACKDROP BANNER - WITH CUSTOMIZABLE SIGN TEXT */}
                <g id="interactive-backdrop">
                  {/* Backdrop standard circle frame */}
                  <circle cx="400" cy="225" r="95" fill={customColors[2] || "#FAF7F2"} stroke={customColors[1] || "#E8DCCB"} strokeWidth="4" opacity="0.96" />
                  {/* Outer circle border matching primary color */}
                  <circle cx="400" cy="225" r="89" fill="none" stroke={customColors[0] || "#D8B7A3"} strokeWidth="2.5" strokeDasharray="4 4" />
                  
                  {/* Dynamic user input message */}
                  <text 
                    x="400" 
                    y="222" 
                    fill="#3A2A1E" 
                    fontSize="12.5" 
                    fontWeight="extrabold" 
                    letterSpacing="2.5" 
                    textAnchor="middle" 
                    className="font-serif shadow-xs"
                  >
                    {backdropText.toUpperCase() || "FELIZ REUNIÓN SIEMPRE"}
                  </text>
                  
                  <text 
                    x="400" 
                    y="242" 
                    fill={customColors[1] || "#C8A86B"} 
                    fontSize="7" 
                    fontWeight="black"
                    letterSpacing="3" 
                    textAnchor="middle"
                    className="font-mono tracking-widest uppercase"
                  >
                    {selectedTheme.toUpperCase()}
                  </text>
                </g>

                {/* 3. SHINY BALLOON DECORATIONS WITH CUSTOM ACTIVE PALETTE */}
                {showBalloons && (
                  <g id="decor-balloons" className="transition-all duration-300">
                    {/* BÁSICO / SUTIL (Always appears as a basic backdrop cluster if balloons is checked) */}
                    <g id="balloons-basic">
                      {/* A simple warm flower cluster on the backdrop frame for base density */}
                      <circle cx="285" cy="180" r="18" fill={customColors[1] || "#C8A86B"} opacity="0.9" />
                      <circle cx="305" cy="160" r="22" fill={customColors[0] || "#D8B7A3"} opacity="0.94" />
                      <circle cx="290" cy="145" r="14" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />
                    </g>

                    {/* INTERMEDIO (Overhead trails with support column anchors) */}
                    {(density === "intermedio" || density === "premium") && (
                      <g id="balloons-intermediate">
                        {/* Left support column balloon clusters */}
                        <circle cx="270" cy="310" r="28" fill={customColors[0] || "#D8B7A3"} opacity="0.92" stroke="#FAF7F2" strokeWidth="0.5" />
                        <circle cx="285" cy="275" r="32" fill={customColors[1] || "#C8A86B"} opacity="0.9" stroke="#FAF7F2" strokeWidth="0.5" />
                        <circle cx="255" cy="290" r="24" fill={customColors[2] || "#FAF7F2"} opacity="0.95" stroke="#FAF7F2" strokeWidth="0.5" />
                        <circle cx="280" cy="335" r="20" fill={customColors[3] || customColors[0]} opacity="0.9" />

                        {/* Left hanging balloon trail */}
                        <circle cx="310" cy="190" r="26" fill={customColors[0] || "#D8B7A3"} opacity="0.9" />
                        <circle cx="335" cy="155" r="30" fill={customColors[2] || "#FAF7F2"} opacity="0.96" />
                        <circle cx="370" cy="134" r="22" fill={customColors[1] || "#C8A86B"} opacity="0.92" />

                        {/* Right hanging balloon trail */}
                        <circle cx="430" cy="134" r="22" fill={customColors[0] || "#D8B7A3"} opacity="0.93" />
                        <circle cx="465" cy="155" r="30" fill={customColors[1] || "#C8A86B"} opacity="0.9" />
                        <circle cx="490" cy="190" r="26" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />

                        {/* Right support column balloon clusters */}
                        <circle cx="545" cy="290" r="24" fill={customColors[1] || "#C8A86B"} opacity="0.91" stroke="#FAF7F2" strokeWidth="0.5" />
                        <circle cx="515" cy="310" r="28" fill={customColors[0] || "#D8B7A3"} opacity="0.94" stroke="#FAF7F2" strokeWidth="0.5" />
                        <circle cx="530" cy="335" r="20" fill={customColors[2] || "#FAF7F2"} opacity="0.93" />
                        <circle cx="535" cy="275" r="32" fill={customColors[3] || customColors[0]} opacity="0.88" stroke="#FAF7F2" strokeWidth="0.5" />
                      </g>
                    )}

                    {/* PREMIUM / IMPONENTE (Overloaded rich organic cascade to bottom stack, floating side heliums with reflections) */}
                    {density === "premium" && (
                      <g id="balloons-premium">
                        {/* Giant floor clusters left and right */}
                        <circle cx="210" cy="445" r="24" fill={customColors[0] || "#D8B7A3"} opacity="0.95" />
                        <circle cx="230" cy="455" r="20" fill={customColors[1] || "#C8A86B"} opacity="0.95" />
                        <circle cx="195" cy="458" r="16" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />

                        <circle cx="590" cy="445" r="24" fill={customColors[1] || "#C8A86B"} opacity="0.95" />
                        <circle cx="570" cy="455" r="20" fill={customColors[0] || "#D8B7A3"} opacity="0.95" />
                        <circle cx="605" cy="458" r="16" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />

                        {/* High-arch ceiling additions closing the ring */}
                        <circle cx="345" cy="115" r="24" fill={customColors[0] || "#D8B7A3"} opacity="0.92" />
                        <circle cx="400" cy="108" r="26" fill={customColors[1] || "#C8A86B"} opacity="0.92" />
                        <circle cx="455" cy="115" r="24" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />

                        {/* Extra side bulk */}
                        <circle cx="230" cy="280" r="35" fill={customColors[1] || "#C8A86B"} opacity="0.88" stroke="#FFF" strokeWidth="0.5" />
                        <circle cx="220" cy="330" r="30" fill={customColors[0] || "#D8B7A3"} opacity="0.9" />
                        <circle cx="245" cy="360" r="25" fill={customColors[2] || "#FAF7F2"} opacity="0.92" />
                        
                        <circle cx="570" cy="280" r="35" fill={customColors[0] || "#D8B7A3"} opacity="0.88" stroke="#FFF" strokeWidth="0.5" />
                        <circle cx="585" cy="330" r="30" fill={customColors[1] || "#C8A86B"} opacity="0.9" />
                        <circle cx="555" cy="360" r="25" fill={customColors[2] || "#FAF7F2"} opacity="0.92" />

                        {/* Helium floating balloons at sides with hanging strings reaching floor */}
                        <path d="M 110 180 L 110 320" stroke="#FFF" strokeWidth="1" opacity="0.4" />
                        <g filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.1))">
                          <ellipse cx="110" cy="160" rx="18" ry="24" fill={customColors[0] || "#D8B7A3"} opacity="0.95" />
                          <circle cx="104" cy="150" r="4" fill="#FFF" opacity="0.85" />
                          <polygon points="107,184 113,184 110,180" fill={customColors[0] || "#D8B7A3"} />
                        </g>

                        <path d="M 690 190 L 690 320" stroke="#FFF" strokeWidth="1" opacity="0.4" />
                        <g filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.1))">
                          <ellipse cx="690" cy="170" rx="18" ry="24" fill={customColors[1] || "#C8A86B"} opacity="0.95" />
                          <circle cx="684" cy="160" r="4" fill="#FFF" opacity="0.85" />
                          <polygon points="687,194 693,194 690,190" fill={customColors[1] || "#C8A86B"} />
                        </g>

                        {/* Realistic shiny reflections */}
                        <circle cx="340" cy="110" r="4" fill="#FFF" opacity="0.8" />
                        <circle cx="395" cy="102" r="5" fill="#FFF" opacity="0.8" />
                        <circle cx="450" cy="110" r="4" fill="#FFF" opacity="0.8" />
                      </g>
                    )}
                  </g>
                )}

                {/* 4. MAIN TABLE LAYOUT WITH SELECTABLE STYLE */}
                <g id="customizable-table">
                  {/* Table pillars */}
                  <rect x="230" y="380" width="14" height="100" fill="#4B3621" />
                  <rect x="556" y="380" width="14" height="100" fill="#4B3621" />

                  {/* Wood Table base support board */}
                  <rect x="190" y="370" width="420" height="15" fill="#8B5A2B" rx="2" stroke="#4B3621" strokeWidth="1.5" />

                  {/* Dynamic tablecloth rendering */}
                  {tableclothStyle === "liso" && (
                    <path 
                      d="M 190 380 L 190 440 Q 300 455 400 440 Q 500 455 610 440 L 610 380 Z" 
                      fill={customColors[0] || "#D8B7A3"} 
                      opacity="0.96" 
                      stroke="#4A3425" 
                      strokeWidth="1.5"
                    />
                  )}

                  {tableclothStyle === "plisado" && (
                    <g>
                      {/* Base cloth draping */}
                      <path 
                        d="M 190 380 L 190 445 L 610 445 L 610 380 Z" 
                        fill={customColors[0] || "#D8B7A3"} 
                        opacity="0.96" 
                      />
                      {/* Pleated folds shadows */}
                      {Array.from({ length: 21 }).map((_, i) => {
                        const xOffset = 190 + i * 20;
                        return (
                          <path 
                            key={i} 
                            d={`M ${xOffset} 380 L ${xOffset + 10} 445`} 
                            stroke="#3A2518" 
                            strokeWidth="3" 
                            opacity="0.22" 
                          />
                        );
                      })}
                      {/* Gold border strip */}
                      <path d="M 190 380 L 610 380" stroke="#C8A86B" strokeWidth="4" />
                    </g>
                  )}

                  {tableclothStyle === "rustico" && (
                    <g>
                      <path 
                        d="M 210 380 L 210 435 Q 300 442 400 432 Q 500 442 590 435 L 590 380 Z" 
                        fill={customColors[2] || "#FAF7F2"} 
                        opacity="0.98" 
                        stroke={customColors[0] || "#B9826B"} 
                        strokeWidth="1" 
                      />
                      {/* Macrame woven tassels borders */}
                      {Array.from({ length: 19 }).map((_, i) => (
                        <line 
                          key={i} 
                          x1={212 + i * 20} 
                          y1="432" 
                          x2={212 + i * 20} 
                          y2="444" 
                          stroke={customColors[1] || "#E8DCCB"} 
                          strokeWidth="2.5" 
                        />
                      ))}
                      {/* Center runners */}
                      <rect x="360" y="380" width="80" height="52" fill={customColors[1] || "#C8A86B"} opacity="0.85" />
                    </g>
                  )}

                  {tableclothStyle === "camino" && (
                    <g>
                      <rect x="200" y="380" width="400" height="20" fill="#6E4720" stroke="#372008" strokeWidth="1.5" />
                      {/* Fabric runner hanging in center */}
                      <path 
                        d="M 350 380 L 350 438 L 450 438 L 450 380 Z" 
                        fill={customColors[2] || "#FAF7F2"} 
                        opacity="0.95" 
                        stroke={customColors[0] || "#B9826B"} 
                        strokeWidth="1" 
                      />
                      <polygon points="350,438 400,454 450,438" fill={customColors[2] || "#FAF7F2"} opacity="0.95" />
                    </g>
                  )}

                  {/* BIRTHDAY PRESENTS (Regalos de Cumpleaños Stacked underneath table on premium setting) */}
                  {density === "premium" && (
                    <g id="birthday-presents" filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.15))">
                      {/* Gift 1: Large square box with a big custom ribbon */}
                      <rect x="255" y="420" width="45" height="40" fill={customColors[0] || "#D8B7A3"} rx="2" stroke="#4B3621" strokeWidth="0.5" />
                      {/* Ribbon lines */}
                      <line x1="277.5" y1="420" x2="277.5" y2="460" stroke={customColors[1] || "#C8A86B"} strokeWidth="4" />
                      <line x1="255" y1="440" x2="300" y2="440" stroke={customColors[1] || "#C8A86B"} strokeWidth="4" />
                      {/* Ribbon bow loop curves */}
                      <path d="M 277.5 420 C 270 410, 270 415, 277.5 418" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="3" />
                      <path d="M 277.5 420 C 285 410, 285 415, 277.5 418" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="3" />

                      {/* Gift 2: Smaller tall box tilted */}
                      <rect x="290" y="410" width="30" height="50" fill={customColors[1] || "#C8A86B"} rx="2" stroke="#4B3621" strokeWidth="0.5" transform="rotate(3, 305, 435)" />
                      <line x1="305" y1="410" x2="305" y2="460" stroke={customColors[2] || "#FAF7F2"} strokeWidth="3" transform="rotate(3, 305, 435)" />
                      <circle cx="305" cy="410" r="3.5" fill={customColors[2] || "#FAF7F2"} />

                      {/* Gift 3: Small flat gift stacked on top of Gift 1 */}
                      <rect x="263" y="402" width="30" height="18" fill={customColors[2] || "#FAF7F2"} rx="1" stroke="#4B3621" strokeWidth="0.5" />
                      <line x1="278" y1="402" x2="278" y2="420" stroke={customColors[0] || "#D8B7A3"} strokeWidth="3" />
                    </g>
                  )}
                </g>


                {/* 5. RECEPTIONS & GREEN FLOWERS */}
                {showFlowers && (
                  <g id="side-flowers" className="transition-all duration-300">
                    {/* Standard Left column support vase */}
                    <path d="M 170 340 Q 185 365 185 385 L 165 385 Q 165 365 180 340 Z" fill="#E8DCCB" stroke="#D4AF37" strokeWidth="1.5" />
                    <circle cx="165" cy="334" r="5" fill={customColors[1] || "#ECE7E1"} />
                    <circle cx="175" cy="326" r="6" fill={customColors[0] || "#D8B7A3"} />
                    <circle cx="185" cy="332" r="5" fill={customColors[2] || "#ECE7E1"} />
 
                    {/* Standard Right column support vase rendered for Intermedio and Premium */}
                    {(density === "intermedio" || density === "premium") && (
                      <g id="side-flower-right">
                        <path d="M 630 340 Q 615 365 615 385 L 635 385 Q 635 365 620 340 Z" fill="#E8DCCB" stroke="#D4AF37" strokeWidth="1.5" />
                        <circle cx="635" cy="334" r="5" fill={customColors[1] || "#ECE7E1"} />
                        <circle cx="625" cy="326" r="6" fill={customColors[0] || "#D8B7A3"} />
                        <circle cx="615" cy="332" r="5" fill={customColors[2] || "#ECE7E1"} />
                      </g>
                    )}

                    {/* PREMIUM / IMPONENTE SPECIALTY DENSE FLORAL CENTERPIECE + DRAPED VINE */}
                    {density === "premium" && (
                      <g id="extra-luxury-flowers">
                        {/* Centered flat bowl for floral spreads on main table */}
                        <rect x="360" y="348" width="80" height="8" rx="4" fill="#E8DCCB" stroke="#D4AF37" strokeWidth="1" />
                        <circle cx="370" cy="342" r="6" fill={customColors[0] || "#D8B7A3"} />
                        <circle cx="382" cy="340" r="7" fill={customColors[2] || "#FAF7F2"} />
                        <circle cx="395" cy="338" r="8" fill={customColors[1] || "#C8A86B"} />
                        <circle cx="410" cy="340" r="7" fill={customColors[0] || "#D8B7A3"} />
                        <circle cx="422" cy="342" r="6" fill={customColors[2] || "#FAF7F2"} />

                        {/* Draped floral vines swagged underneath table borders */}
                        <path d="M 230 380 Q 295 405 360 380" fill="none" stroke="#2D6A4F" strokeWidth="2.5" opacity="0.8" />
                        <path d="M 440 380 Q 500 405 560 380" fill="none" stroke="#2D6A4F" strokeWidth="2.5" opacity="0.8" />

                        {/* Scattered floral petals on the floor */}
                        <circle cx="300" cy="460" r="2.5" fill={customColors[0]} opacity="0.75" />
                        <circle cx="320" cy="465" r="2" fill={customColors[1]} opacity="0.8" />
                        <circle cx="350" cy="470" r="3" fill={customColors[2]} opacity="0.9" />
                        <circle cx="450" cy="470" r="2" fill={customColors[0]} opacity="0.85" />
                        <circle cx="480" cy="465" r="3" fill={customColors[1]} opacity="0.7" />
                        <circle cx="500" cy="460" r="2.5" fill={customColors[2]} opacity="0.9" />
                      </g>
                    )}
                  </g>
                )}

                {/* 6. REALISTIC THEMATIC BIRTHDAY CAKE */}
                {(density === "intermedio" || density === "premium") && (
                  <g id="birthday-cake" filter="drop-shadow(0px 3px 5px rgba(0,0,0,0.15))">
                    {/* Fine brass standard cake base support */}
                    <path d="M 370 370 L 430 370 L 415 380 L 385 380 Z" fill="#ECE7E1" stroke="#D4AF37" strokeWidth="1" />
                    <rect x="365" y="364" width="70" height="6" rx="2" fill="#FAF7F2" stroke="#D4AF37" strokeWidth="1" />
                    
                    {/* Base cake tier (shown in both intermedio & premium) */}
                    <rect x="375" y="336" width="50" height="28" rx="2" fill={cakeFrostingColor} stroke="#A37E58" strokeWidth="0.5" />
                    {/* Drizzled caramel looping lines */}
                    <path d="M 375 344 Q 400 350 425 344" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="2" />
                    
                    {/* Middle level tier */}
                    {(cakeTiers >= 2 || density === "premium") && (
                      <g id="cake-tier-2">
                        <rect x="383" y="312" width="34" height="24" rx="2" fill={cakeFrostingColor} stroke="#A37E58" strokeWidth="0.5" />
                        <path d="M 383 318 Q 400 323 417 318" fill="none" stroke={customColors[1] || "#C8A86B"} strokeWidth="2" opacity="0.8" />
                      </g>
                    )}
                    
                    {/* Top level tier (always added in premium / imponente density for extra birthday prestige) */}
                    {(cakeTiers >= 3 || density === "premium") && (
                      <g id="cake-tier-3">
                        <rect x="390" y="294" width="20" height="18" rx="1" fill={cakeFrostingColor} stroke="#A37E58" strokeWidth="0.5" />
                      </g>
                    )}
                    
                    {/* Candle & Flame */}
                    <line x1="400" y1="294" x2="400" y2="284" stroke="#FFF" strokeWidth="2" />
                    <circle cx="400" cy="281" r="3.5" fill="#FF7675" filter="drop-shadow(0px 0px 4px #FF7675)" />
                  </g>
                )}
              </svg>
            </div>

            {/* Render Bottom Meta indicators */}
            <div className="bg-brand-brown/95 backdrop-blur-xs p-5 z-10 border-t border-brand-beige flex flex-col sm:flex-row items-center justify-between text-white space-y-3 sm:space-y-0">
              <div className="text-left">
                <p className="text-xs uppercase tracking-widest text-brand-gold font-bold flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Maqueta Configurada: {selectedTheme}</span>
                </p>
                <p className="text-[9.5px] text-brand-beige mt-0.5 leading-none">
                  Lugar: <strong>{config?.location || "Salón"}</strong> · Escalabilidad: {density.toUpperCase()} · Mantel: {tableclothStyle.toUpperCase()}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-mono bg-white/10 px-2 py-1 rounded text-brand-beige">
                  Homenajeado/a: {config?.hostName || "Sofía"}
                </span>
                <span className="bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] font-bold text-[9px] uppercase tracking-widest py-1 px-2.5 rounded">
                  ✓ Render Virtual Listo
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
