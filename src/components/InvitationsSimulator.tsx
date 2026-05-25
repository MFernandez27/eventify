import React, { useState, useEffect } from "react";
import { Send, Smartphone, Calendar, MapPin, Clock, Plus, Users, ShieldAlert, Sparkles, Check, X, ExternalLink } from "lucide-react";
import { EventConfigInput } from "./types";

interface GuestRSVP {
  id: string;
  name: string;
  attending: boolean;
  guestsCount: number;
  dietaryNote: string;
  role: string;
}

interface InvitationsSimulatorProps {
  config: EventConfigInput;
  onConfigChange: (config: EventConfigInput) => void;
}

export default function InvitationsSimulator({ config, onConfigChange }: InvitationsSimulatorProps) {
  const [hostName, setHostName] = useState(config?.hostName || "Sofía");
  const [eventDate, setEventDate] = useState("2026-06-15");
  const [eventTime, setEventTime] = useState("17:00");
  const [eventAddress, setEventAddress] = useState("Jardines de Olivos, Av. Libertador 2400");
  const [headline, setHeadline] = useState(`¡Estás invitado a celebrar junto a ${config?.hostName || "Sofía"}!`);

  // Suggest values based on step 1 config changes
  useEffect(() => {
    if (config) {
      if (config.hostName) {
        setHostName(config.hostName);
        setHeadline(`¡Estás invitado a celebrar junto a ${config.hostName}!`);
      }
      if (config.eventDate) {
        setEventDate(config.eventDate);
      }
    }
  }, [config]);

  const handleHostNameChange = (newName: string) => {
    setHostName(newName);
    onConfigChange?.({
      ...config,
      hostName: newName
    });
  };
  
  // Simulated RSVP records
  const [guests, setGuests] = useState<GuestRSVP[]>([
    { id: "g-1", name: "Estanislao Martínez", attending: true, guestsCount: 3, dietaryNote: "Vegetariano", role: "Tío de Bautista" },
    { id: "g-2", name: "Sofía & Bruno Rossi", attending: true, guestsCount: 2, dietaryNote: "Sin Restricciones", role: "Compañero de sala" },
    { id: "g-3", name: "Valentina Garay", attending: false, guestsCount: 0, dietaryNote: "Ninguna", role: "Prina directa" },
    { id: "g-4", name: "Martina Fernández", attending: true, guestsCount: 4, dietaryNote: "Celíaca (Sin TACC)", role: "Madre de León" }
  ]);

  const [newSimulatedName, setNewSimulatedName] = useState("");
  const [newSimulatedAttending, setNewSimulatedAttending] = useState(true);
  const [newSimulatedCount, setNewSimulatedCount] = useState(2);
  const [newSimulatedDiet, setNewSimulatedDiet] = useState("");
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);

  // Generate WhatsApp message and target link
  const generateWhatsAppDetails = () => {
    const d = new Date(eventDate + "T12:00:00");
    const formattedDate = (!isNaN(d.getTime())) 
      ? d.toLocaleDateString("es-AR", { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
      : eventDate;

    const messageText = `✨ *¡ESTÁS INVITADO/A!* ✨\n\n*${headline}*\n\n🎈 *Celebración de:* ${hostName || "Nuestra Fiesta"}\n📅 *Fecha:* ${formattedDate}\n⏰ *Hora:* ${eventTime} hs\n📍 *Lugar:* ${eventAddress}\n\n👉 *Por favor confirmá tu asistencia ingresando al siguiente enlace:* https://fiesta-a-medida.com/invitaciones/${encodeURIComponent((hostName || "invitacion").toLowerCase())}`;
    
    return {
      text: messageText,
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(messageText)}`
    };
  };

  const copyWhatsAppMessage = () => {
    const details = generateWhatsAppDetails();
    navigator.clipboard.writeText(details.text);
    setShowCopyFeedback(true);
    setTimeout(() => setShowCopyFeedback(false), 3500);
  };

  const handleAddSimulatedRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSimulatedName.trim()) return;

    const newRecord: GuestRSVP = {
      id: `g-${Date.now()}`,
      name: newSimulatedName,
      attending: newSimulatedAttending,
      guestsCount: newSimulatedAttending ? newSimulatedCount : 0,
      dietaryNote: newSimulatedDiet || "Sin Restricciones",
      role: "Invitado de la plataforma"
    };

    setGuests([newRecord, ...guests]);
    setNewSimulatedName("");
    setNewSimulatedDiet("");
  };

  const simulateQuickGuest = () => {
    const randomNames = ["Clara Ocampo", "Hernán Casares", "Maia Kestel", "Patricio Sola", "Gisela Ramos"];
    const randomDiets = ["Sin Restricciones", "Sabor Vegano", "Alergia frutos secos", "Sin TACC"];
    const name = randomNames[Math.floor(Math.random() * randomNames.length)];
    const diet = randomDiets[Math.floor(Math.random() * randomDiets.length)];
    const attends = Math.random() > 0.2;

    const quickRecord: GuestRSVP = {
      id: `g-${Date.now()}`,
      name: `${name} ${attends ? "& familia" : ""}`,
      attending: attends,
      guestsCount: attends ? Math.floor(Math.random() * 3) + 1 : 0,
      dietaryNote: diet,
      role: "Asistente Automatizado"
    };

    setGuests([quickRecord, ...guests]);
  };

  const totalConfirmed = guests
    .filter(g => g.attending)
    .reduce((sum, g) => sum + g.guestsCount, 0);

  return (
    <section id="invitaciones-seccion" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9FF] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-terracotta uppercase block mb-3">
            Interactividad de Convocatoria
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-elegant font-bold text-brand-brown tracking-tight">
            Invitaciones Digitales con Control RSVP
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto my-4"></div>
          <p className="text-sm text-brand-gray leading-relaxed">
            Diseñá la invitación coordinada digitalmente. Enviala por WhatsApp y recolectá de forma automatizada las confirmaciones, cantidad de acompañantes (adultos/niños) e intolerancias alimentarias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls - Left side (spanning 4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-brand-beige shadow-sm flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-brand-bg pb-3">
                <h3 className="text-base font-serif-elegant font-bold text-brand-brown">
                  Campos de la Invitación
                </h3>
                <span className="bg-brand-brown text-white text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded">
                  PASO 5
                </span>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                  Título de Encabezado
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-brand-terracotta"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                  Nombre del Homenajeado/a
                </label>
                <input
                  type="text"
                  value={hostName}
                  onChange={(e) => handleHostNameChange(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-brand-terracotta font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                    Fecha del Evento
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => {
                      const newD = e.target.value;
                      setEventDate(newD);
                      onConfigChange?.({
                        ...config,
                        eventDate: newD
                      });
                    }}
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-brand-terracotta"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                    Hora del Evento
                  </label>
                  <input
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-brand-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-1.5">
                  Dirección del Evento
                </label>
                <input
                  type="text"
                  value={eventAddress}
                  onChange={(e) => setEventAddress(e.target.value)}
                  className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded p-2.5 focus:outline-none focus:border-brand-terracotta"
                />
              </div>

              <div className="pt-4 border-t border-brand-bg space-y-2.5">
                {/* Visual Feedback notice */}
                {showCopyFeedback && (
                  <div className="text-[11px] text-[#2D6A4F] bg-[#EAF2EC] border border-[#A2C7AD] py-1.5 px-3 rounded-lg text-center animate-pulse font-medium">
                    ¡Texto de invitación copiado al portapapeles! 📋✨
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={copyWhatsAppMessage}
                    className="py-2.5 bg-brand-brown hover:bg-brand-terracotta text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-3xs"
                  >
                    <span>📋 Copiar Detalle</span>
                  </button>

                  <a
                    href={generateWhatsAppDetails().url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-3xs text-center decoration-none"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Enviar WhatsApp</span>
                  </a>
                </div>
                
                <p className="text-[9px] text-brand-gray text-center mt-1">
                  Se generará tu mensaje personalizado automáticamente listo para enviar a tus invitados.
                </p>
              </div>
            </div>

            {/* Quick RSVP Simulator form inline */}
            <div className="mt-6 pt-5 bg-brand-bg/50 p-4 rounded-xl border border-brand-beige">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-brown mb-2 text-center text-brand-terracotta">
                Simular Confirmación de Invitado
              </span>
              <form onSubmit={handleAddSimulatedRSVP} className="space-y-3">
                <input
                  type="text"
                  placeholder="Nombre de invitado"
                  value={newSimulatedName}
                  onChange={(e) => setNewSimulatedName(e.target.value)}
                  required
                  className="w-full bg-white border border-brand-beige text-xs text-brand-brown rounded p-2 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newSimulatedAttending ? "si" : "no"}
                    onChange={(e) => {
                      const yes = e.target.value === "si";
                      setNewSimulatedAttending(yes);
                    }}
                    className="bg-white border border-brand-beige text-xs text-brand-brown rounded p-2"
                  >
                    <option value="si">Asiste (Sí)</option>
                    <option value="no">Declinó (No)</option>
                  </select>
                  {newSimulatedAttending && (
                    <input
                      type="number"
                      min="1"
                      placeholder="Cupos"
                      value={newSimulatedCount}
                      onChange={(e) => setNewSimulatedCount(parseInt(e.target.value))}
                      className="bg-white border border-brand-beige text-xs text-brand-brown rounded p-2"
                    />
                  )}
                </div>
                <input 
                  type="text"
                  placeholder="Hábito alimentación (Sin TACC, Veggie...)"
                  value={newSimulatedDiet}
                  onChange={(e) => setNewSimulatedDiet(e.target.value)}
                  className="w-full bg-white border border-brand-beige text-xs text-brand-brown rounded p-2 text-[11px]"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 bg-brand-gold text-brand-brown font-semibold text-[10px] uppercase tracking-widest rounded"
                >
                  Confirmar en Vivo
                </button>
              </form>
            </div>
          </div>

          {/* Device Mockup Preview - Center (spanning 4 cols) */}
          <div className="lg:col-span-4 flex justify-center items-center">
            
            {/* Elegant Mobile Phone Container */}
            <div className="w-[310px] h-[550px] bg-brand-brown rounded-[40px] px-3.5 pt-3.5 pb-4 shadow-2xl border-4 border-brand-beige relative overflow-hidden shrink-0 flex flex-col justify-between">
              
              {/* Top Speaker Notch bar */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-brand-brown rounded-b-xl z-30 flex items-center justify-center">
                <div className="w-10 h-1 bg-white/20 rounded-full mb-1"></div>
              </div>

              {/* Live screen workspace inside the phone container */}
              <div className="w-full h-full bg-white rounded-[26px] overflow-hidden flex flex-col justify-between p-4 pt-8 text-center text-brand-brown z-10 relative bg-gradient-to-b from-brand-beige to-white">
                
                {/* Background watermarks or gold borders in screen */}
                <div className="absolute inset-1.5 rounded-[22px] border border-brand-gold/25 pointer-events-none"></div>

                {/* Cover visual representation (no childish imagery, rather clean aesthetic details) */}
                <div className="space-y-3.5 my-auto">
                  
                  {/* Visual micro flower icon */}
                  <div className="w-7 h-7 rounded-full bg-brand-terracotta/10 text-brand-terracotta mx-auto flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  </div>

                  {/* Headline */}
                  <p className="text-[10px] font-bold tracking-[0.2em] text-brand-gold uppercase">
                    Invitación Exclusiva
                  </p>

                  <h4 className="text-xl font-serif-elegant font-bold leading-tight uppercase px-2">
                    {headline}
                  </h4>

                  <span className="inline-block py-1 px-3 text-[12px] uppercase tracking-widest font-semibold font-serif-elegant text-white bg-brand-brown rounded">
                    {hostName || "Nuestra Celebración"}
                  </span>

                  <div className="w-8 h-px bg-brand-gold mx-auto"></div>

                  {/* Date, Time and Address with subtle micro layouts */}
                  <div className="space-y-2 text-xs text-brand-brownpx-2 max-w-[210px] mx-auto text-center">
                    <div className="flex items-center justify-center space-x-1 px-2.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                      <span className="font-semibold text-[11px] truncate">{eventDate}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-brand-terracotta shrink-0" />
                      <span className="text-[11px]">{eventTime} hs</span>
                    </div>
                    <div className="flex items-start justify-center space-x-1 max-w-[190px] mx-auto">
                      <MapPin className="w-3.5 h-3.5 text-brand-terracotta shrink-0 mt-0.5" />
                      <span className="text-[10px] leading-tight text-brand-gray text-center">{eventAddress}</span>
                    </div>
                  </div>

                </div>

                {/* Action buttons (Simulating RSVPs on phone screen) */}
                <div className="space-y-1.5 mt-auto relative z-20">
                  <span className="block text-[8px] uppercase tracking-wider text-brand-gray mb-1">Asistencia con un click (RSVP)</span>
                  <div className="grid grid-cols-2 gap-1.5 px-3">
                    <button 
                      type="button"
                      onClick={() => alert("Simulación: Has confirmado asistencia de +2 personas.")}
                      className="py-1.5 bg-brand-terracotta text-white text-[9px] uppercase font-bold tracking-widest rounded cursor-pointer hover:bg-brand-brown transition-colors"
                    >
                      Asistiré
                    </button>
                    <button 
                      type="button"
                      onClick={() => alert("Simulación: Has enviado aviso de declinación.")}
                      className="py-1.5 bg-brand-gray text-white text-[9px] uppercase font-bold tracking-widest rounded cursor-pointer hover:bg-brand-brown transition-colors"
                    >
                      Declinar
                    </button>
                  </div>
                  <span className="block text-[7px] text-brand-gray/80 mt-1">Plataforma Eventify</span>
                </div>

              </div>

            </div>

          </div>

          {/* Realtime Guest Logs and RSVP Dashboard - Right side (spanning 4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-brand-beige shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-brand-bg pb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">
                  Tablero de Confirmaciones
                </h4>
                <span className="text-[10px] font-bold text-brand-terracotta bg-brand-bg px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>{totalConfirmed} de {guests.length} asistirán</span>
                </span>
              </div>

              {/* Simulate button shortcut */}
              <button
                type="button"
                onClick={simulateQuickGuest}
                className="w-full py-1.5 border border-dashed border-brand-gold hover:bg-brand-bg text-[10px] font-bold uppercase tracking-widest text-brand-gold rounded transition-colors"
              >
                + Simular Respuesta al Azar
              </button>

              {/* Attendance Sheet Button Link */}
              <a
                href="https://docs.google.com/spreadsheets/d/1YUzKtxiEDIb-dkOzGJq3QfP1pDLlRTSDl1s36-YSLDM/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-[#EAF2EC] border border-[#A2C7AD] hover:bg-[#D9E9DF] text-[10px] text-[#2D6A4F] uppercase font-mono font-bold tracking-wider rounded-lg transition-all flex items-center justify-center space-x-1.5 shadow-3xs cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                <span>Planilla de Asistencia</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#2D6A4F]" />
              </a>

              {/* Guest Records List */}
              <div className="space-y-2 mt-4 max-h-[290px] overflow-y-auto pr-1">
                {guests.map((g) => (
                  <div key={g.id} className="p-3 bg-brand-bg/50 rounded-lg border border-brand-beige flex items-center justify-between text-xs text-brand-brown">
                    
                    <div className="text-left space-y-0.5">
                      <p className="font-semibold text-brand-brown leading-tight">
                        {g.name}
                      </p>
                      
                      <div className="flex flex-wrap gap-x-2 text-[10px] text-brand-gray">
                        {g.attending && (
                          <span className="text-brand-terracotta font-medium">
                            +{g.guestsCount} cupos
                          </span>
                        )}
                        <span>· {g.dietaryNote}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 shrink-0">
                      {g.attending ? (
                        <span className="p-1 rounded-full bg-green-500/10 text-green-600">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="p-1 rounded-full bg-red-500/10 text-red-600">
                          <X className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>

            {/* Micro warning about GDPR / Security */}
            <div className="mt-5 pt-3.5 border-t border-brand-bg text-center">
              <span className="inline-block text-[10px] text-brand-gray leading-none">
                Cumple con protección de bases de datos de CABA. Los emails de invitados se anonimizan automáticamente a la finalización del festejo.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
