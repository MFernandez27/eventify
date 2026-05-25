import React, { useState } from "react";
import { SUPPLIERS } from "./data";
import { Supplier, EventConfigInput } from "./types";
import { Star, MessageCircle, Heart, Search, Filter, MailCheck, MapPin, BadgePercent, CheckCircle, Navigation } from "lucide-react";

interface SupplierMarketplaceProps {
  onSelectedSupplierChange?: (supplier: Supplier) => void;
  config?: EventConfigInput;
}

export default function SupplierMarketplace({ onSelectedSupplierChange, config }: SupplierMarketplaceProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [savedSuppliers, setSavedSuppliers] = useState<string[]>([]);
  const [isQuotingSupplier, setIsQuotingSupplier] = useState<Supplier | null>(null);
  const [quoteSentSuccess, setQuoteSentSuccess] = useState(false);
  const [quickNotes, setQuickNotes] = useState("");
  const [onlyShowZoneMatches, setOnlyShowZoneMatches] = useState<boolean>(true);

  const categories = [
    "Todos",
    "Pastelerías",
    "Catering",
    "Decoradores",
    "Floristas",
    "Animadores",
    "DJ y sonido",
    "Diseñadores de papelería"
  ];

  const supplierCoversZone = (supplierZone: string, chosenZone: string): boolean => {
    if (!chosenZone) return true;
    
    const sup = supplierZone.toLowerCase();
    const cho = chosenZone.toLowerCase();
    
    // Direct inclusion
    if (sup.includes(cho)) return true;
    if (cho.includes(sup)) return true;
    
    // Custom smart mapping
    if (cho === "caba") {
      return sup.includes("caba") || sup.includes("nacionales") || sup.includes("gba") || sup.includes("provincia");
    }
    if (cho === "zona norte" || cho.includes("pilar") || cho.includes("tigre") || cho.includes("escobar")) {
      return sup.includes("norte") || sup.includes("pilar") || sup.includes("tigre") || sup.includes("escobar") || sup.includes("gba") || sup.includes("toda la provincia");
    }
    if (cho === "zona oeste") {
      return sup.includes("oeste") || sup.includes("gba") || sup.includes("provincia") || sup.includes("toda la provincia");
    }
    if (cho === "zona sur") {
      return sup.includes("sur") || sup.includes("gba") || sup.includes("provincia") || sup.includes("toda la provincia");
    }
    if (cho === "gba") {
      return true; // Match anything in GBA / CABA
    }
    
    return true;
  };

  // Filter supplier catalog in real-time
  const filteredSuppliers = SUPPLIERS.filter((sup) => {
    const matchesSearch = 
      sup.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      sup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sup.zone.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === "Todos" || 
      sup.category === selectedCategory;

    const matchesZone = 
      !onlyShowZoneMatches || 
      !config?.eventZone || 
      supplierCoversZone(sup.zone, config.eventZone);

    return matchesSearch && matchesCategory && matchesZone;
  });

  const toggleSaveSupplier = (id: string) => {
    if (savedSuppliers.includes(id)) {
      setSavedSuppliers(savedSuppliers.filter((sId) => sId !== id));
    } else {
      setSavedSuppliers([...savedSuppliers, id]);
    }
  };

  const handleOpenQuoteModal = (supplier: Supplier) => {
    setIsQuotingSupplier(supplier);
    setQuoteSentSuccess(false);
    setQuickNotes("");
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSentSuccess(true);
    setTimeout(() => {
      setIsQuotingSupplier(null);
      setQuoteSentSuccess(false);
    }, 2500);
  };

  return (
    <section id="proveedores-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Marketplace Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
            Cartilla de Proveedores de tu Zona
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Conectá con Proveedores
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-sm text-brand-gray leading-relaxed">
            Una vez bosquejada tu propuesta estética ideal, te vinculamos directamente con especialistas calificados de tu zona. Comparamos disponibilidad y presupuestos según el tipo de fiesta elegido.
          </p>
        </div>

        {/* Filters and Search Dashboard */}
        <div className="bg-white rounded-2xl border border-brand-beige p-5 sm:p-7 mb-10 shadow-sm space-y-4">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-brand-nude" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por zona, nombre o servicio (Ej. 'Pastel', 'Globo', 'Zona Norte')..."
                className="w-full pl-10 pr-4 py-2.5 bg-brand-bg text-xs rounded border border-brand-beige text-brand-brown focus:outline-none focus:border-brand-terracotta"
              />
            </div>

            {/* Quick Summary state indicator */}
            <div className="text-right shrink-0">
              <span className="text-[11px] font-mono text-brand-gray">
                Mostrando <strong>{filteredSuppliers.length}</strong> de {SUPPLIERS.length} proveedores certificados
              </span>
            </div>

          </div>

          {/* Categories Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-brand-bg">
            <span className="text-[10px] font-bold uppercase text-brand-gray mr-2 flex items-center space-x-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Categoría:</span>
            </span>
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider rounded transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-brown text-white shadow-xs"
                      : "bg-brand-bg text-brand-brown hover:bg-brand-beige/50 border border-brand-beige/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* Suppliers Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSuppliers.map((sup) => {
            const isSaved = savedSuppliers.includes(sup.id);
            return (
              <div 
                key={sup.id} 
                className="bg-white rounded-2xl border border-brand-beige overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                
                {/* Photo Header */}
                <div className="relative h-44 bg-brand-beige/35">
                  <img 
                    src={sup.images[0]} 
                    alt={sup.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200 hover:scale-105" 
                  />
                  <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs text-[9px] uppercase font-bold tracking-widest text-brand-brown py-1 px-2.5 rounded shadow-xs border border-brand-beige">
                    {sup.category}
                  </span>
                  
                  {/* Heart Save Floating */}
                  <button
                    onClick={() => toggleSaveSupplier(sup.id)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/85 hover:bg-white text-brand-terracotta shadow transition-all cursor-pointer"
                    aria-label="Save Supplier"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-brand-terracotta' : ''}`} />
                  </button>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-brand-gold flex items-center space-x-0.5">
                        <Star className="w-3.5 h-3.5 fill-brand-gold shrink-0" />
                        <span>{sup.stars.toFixed(1)}</span>
                        <span className="text-brand-gray font-normal">({sup.reviewsCount} reseñas)</span>
                      </span>
                      <span className="text-[10px] font-mono text-brand-gray uppercase">Precio: {sup.priceLevel}</span>
                    </div>

                    <h4 className="text-base font-serif-elegant font-bold text-brand-brown">
                      {sup.name}
                    </h4>

                    {/* Zone indicators */}
                    <p className="text-[10px] text-brand-gray flex items-center space-x-1 mt-1 font-mono">
                      <MapPin className="w-3 h-3 text-brand-terracotta" />
                      <span>{sup.zone}</span>
                    </p>

                    <p className="text-[11px] text-brand-gray/85 mt-2.5 leading-relaxed">
                      {sup.description}
                    </p>

                    {/* Service highlights list */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {sup.services.slice(0, 3).map((srv, i) => (
                        <span 
                          key={i} 
                          className="bg-brand-bg text-[9px] text-brand-brown px-1.5 py-0.5 rounded border border-brand-beige/50"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="mt-5 pt-4 border-t border-brand-bg space-y-2">
                    
                    {/* Real Direct WhatsApp Contact */}
                    <a
                      href={`https://wa.me/${sup.contactPhone.replace(/\+/g, "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `¡Hola ${sup.name}! Vi tu servicio en Eventify y me encantaría cotizar para mi celebración.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-widest rounded flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Directo</span>
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleOpenQuoteModal(sup)}
                        className="py-1.5 bg-brand-bg hover:bg-brand-beige text-brand-brown text-[9px] uppercase font-bold tracking-widest rounded transition-colors"
                      >
                        Pedir Presupuesto
                      </button>
                      <button
                        onClick={() => {
                          toggleSaveSupplier(sup.id);
                          if (!isSaved) alert(`¡${sup.name} guardado en tu propuesta! Podrás verlo en tus reportes estéticos.`);
                        }}
                        className={`py-1.5 text-[9px] uppercase font-bold tracking-widest rounded transition-colors border ${
                          isSaved 
                            ? "bg-brand-brown text-[#FAF7F2] border-brand-brown" 
                            : "bg-white text-brand-gray hover:bg-brand-bg border-brand-beige"
                        }`}
                      >
                        {isSaved ? "Guardado" : "Guardar"}
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty state if filtered results are 0 */}
        {filteredSuppliers.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-brand-beige max-w-lg mx-auto">
            <span className="text-2xl block mb-2">✦</span>
            <p className="text-xs tracking-wider uppercase font-bold text-brand-brown">No encontramos proveedores coincidentes</p>
            <p className="text-[11px] text-brand-gray mt-1">Intentá ampliando los filtros de zona, quitando filtros de categoría o borrando términos de búsqueda.</p>
          </div>
        )}

      </div>

      {/* DYNAMIC INTERACTIVE DISCREET LIGHTBOX MODAL FOR DYNAMIC REQUESTS */}
      {isQuotingSupplier && (
        <div className="fixed inset-0 bg-brand-brown/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 border border-brand-gold shadow-2xl relative">
            
            <button 
              onClick={() => setIsQuotingSupplier(null)}
              className="absolute top-4 right-4 text-brand-gray hover:text-brand-brown text-sm font-bold p-1 bg-brand-bg rounded-full w-6 h-6 flex items-center justify-center"
            >
              ✕
            </button>

            {quoteSentSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-green-500/10 text-green-600 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-serif-elegant font-bold text-brand-brown">
                  ¡Solicitud Enviada con Éxito!
                </h4>
                <p className="text-xs text-brand-gray max-w-xs mx-auto">
                  Hemos transmitido los detalles de tu evento (vajilla, colores sincronizados, invitados) a <strong>{isQuotingSupplier.name}</strong>. Te responderán por email en un plazo menor a 12 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitQuote} className="space-y-4">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold bg-brand-brown text-white py-0.5 px-2.5 rounded-full inline-block">
                  FM - Solicitud Express
                </span>
                
                <h4 className="text-lg font-serif-elegant font-bold text-brand-brown">
                  Pedir Presupuesto a {isQuotingSupplier.name}
                </h4>

                <p className="text-[11px] text-brand-gray leading-relaxed">
                  Generaremos una solicitud unificada que incluye tu configuración de vajilla y ambientación cargadas en la plataforma de Eventify.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-brand-brown mb-1">Nombre Solicitante</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Tu nombre completo"
                      className="w-full bg-brand-bg text-xs border border-brand-beige p-2 rounded focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-brand-brown mb-1">Email de Respuesta</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="ejemplo@correo.com"
                      className="w-full bg-brand-bg text-xs border border-brand-beige p-2 rounded focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-brand-brown mb-1">Aclaraciones / Restricciones manuales</label>
                    <textarea 
                      rows={2}
                      value={quickNotes}
                      onChange={(e) => setQuickNotes(e.target.value)}
                      placeholder="Cosas específicas (ej. necesito envío a Pilar antes de las 12hs, etc.)"
                      className="w-full bg-brand-bg text-xs border border-brand-beige p-2 rounded focus:outline-none" 
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-terracotta hover:bg-brand-brown text-white text-xs font-bold uppercase tracking-widest rounded transition-all shadow-md flex items-center justify-center space-x-1"
                >
                  <MailCheck className="w-3.5 h-3.5" />
                  <span>Enviar parámetros unificados</span>
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
