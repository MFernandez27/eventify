import React, { useState } from "react";
import { CreditCard, CheckCircle2, ShieldCheck, Landmark, Receipt, Sparkles, ArrowRight, Lock } from "lucide-react";
import { EventConfigInput } from "./types";
import { THEMES_INFO } from "./data";
import { BUDGET_OPTIONS, getActiveBudgetIndices } from "./BudgetCalculator";

interface PaymentModuleProps {
  config: EventConfigInput;
  isPaid: boolean;
  onPaymentSuccess: () => void;
  onNavigateToInvitations: () => void;
}

export default function PaymentModule({ 
  config, 
  isPaid, 
  onPaymentSuccess, 
  onNavigateToInvitations 
}: PaymentModuleProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer">("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Re-calculate pricing components to be perfectly synchronized with BudgetCalculator
  const guests = config.guestsCount || 25;
  const indices = getActiveBudgetIndices(config);

  const selectedCateringOpt = BUDGET_OPTIONS.catering[indices.cateringIdx];
  const selectedCakeOpt = BUDGET_OPTIONS.cake[indices.cakeIdx];
  const selectedSweetOpt = BUDGET_OPTIONS.sweet[indices.sweetIdx];
  const selectedVajillaOpt = BUDGET_OPTIONS.vajilla[indices.vajillaIdx];
  const selectedDecorOpt = BUDGET_OPTIONS.decor[indices.decorIdx];
  const selectedActivitiesOpt = BUDGET_OPTIONS.activities[indices.activitiesIdx];

  const cateringBaseCost = selectedCateringOpt.price * guests;
  const cakeCost = selectedCakeOpt.price;
  const sweetTableCost = selectedSweetOpt.price * guests;
  const vajillaCost = selectedVajillaOpt.price * guests;
  const totalDecorCost = selectedDecorOpt.price;
  const activitiesCost = selectedActivitiesOpt.price;

  // Exact math total
  const finalTotal = cateringBaseCost + cakeCost + sweetTableCost + vajillaCost + totalDecorCost + activitiesCost;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0
    }).format(val);
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (paymentMethod === "card") {
      if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
        // Offer quick autofill, but warn the user to fill or click
        setCardNumber("4556 •••• •••• 8820");
        setCardName(config.hostName ? `${config.hostName} S.` : "Milena Fernández");
        setCardExpiry("10/29");
        setCardCvv("482");
        return;
      }
    }

    setIsProcessing(true);
    
    // Simulating safe premium API processing time
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div id="seccion-pago-lock" className="max-w-4xl mx-auto bg-white rounded-2xl border border-brand-beige shadow-sm overflow-hidden text-left relative z-10 transition-all duration-300">
      
      {/* Banner / Header */}
      <div className={`p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-bg transition-colors ${
        isPaid ? "bg-emerald-50" : "bg-gradient-to-r from-brand-bg to-white"
      }`}>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Receipt className={`w-5 h-5 ${isPaid ? "text-emerald-600 animate-bounce" : "text-brand-terracotta"}`} />
            <h3 className="text-lg font-serif-elegant font-bold text-brand-brown">
              Contratación & Checkout del Evento
            </h3>
          </div>
          <p className="text-xs text-brand-gray">
            {isPaid 
              ? "Transacción verificada correctamente. ¡Disfrutá la configuración!" 
              : "Consolida las señas y abona de forma unificada con respaldo legal y comercial."}
          </p>
        </div>

        <div>
          {isPaid ? (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
              <span>● Pago Aprobado Exitosamente</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-[#FAF3E6] text-brand-gold text-[10px] font-bold uppercase tracking-wider rounded-full border border-brand-beige">
              <Lock className="w-3 h-3 text-brand-gold mr-1" />
              <span>Pendiente de Pago</span>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* Col 5: Receipt summary list */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-brand-bg/40 border-b lg:border-b-0 lg:border-r border-brand-bg space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-brown">Resumen del Evento</h4>
          
          <div className="space-y-3.5 text-xs text-brand-brown/90">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-semibold block">{config.eventType}</span>
                <span className="text-[10px] text-brand-gray">{guests} Invitados · Estilo {config.style}</span>
                <span className="text-[9.5px] text-brand-terracotta block mt-0.5">Gastronomía: {selectedCateringOpt.name}</span>
              </div>
              <span className="font-mono text-[11px]">{formatCurrency(cateringBaseCost)}</span>
            </div>

            {cakeCost > 0 && (
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-gray">Torta Principal ("{selectedCakeOpt.name}")</span>
                <span className="font-mono">{formatCurrency(cakeCost)}</span>
              </div>
            )}

            {sweetTableCost > 0 && (
              <div className="flex justify-between items-start text-[11px]">
                <div>
                  <span className="text-brand-gray block">Mesa Dulce ("{selectedSweetOpt.name}")</span>
                  <span className="text-[9px] text-brand-gray/80 italic">{selectedSweetOpt.desc}</span>
                </div>
                <span className="font-mono">{formatCurrency(sweetTableCost)}</span>
              </div>
            )}

            {vajillaCost > 0 && (
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-gray">Vajilla ("{selectedVajillaOpt.name}")</span>
                <span className="font-mono">{formatCurrency(vajillaCost)}</span>
              </div>
            )}

            <div className="flex justify-between items-start text-[11px]">
              <div>
                <span className="text-brand-gray block">Ambientación ("{selectedDecorOpt.name}")</span>
                <span className="text-[9px] text-brand-gray/80 italic">{selectedDecorOpt.desc}</span>
              </div>
              <span className="font-mono">{formatCurrency(totalDecorCost)}</span>
            </div>

            {activitiesCost > 0 && (
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-brand-gray">Entretenimiento ("{selectedActivitiesOpt.name}")</span>
                <span className="font-mono">{formatCurrency(activitiesCost)}</span>
              </div>
            )}
          </div>

          <div className="h-px bg-brand-beige/80 my-2"></div>

          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brown">Monto Total Unificado:</span>
            <span className="text-xl font-mono font-extrabold text-[#2D6A4F]">{formatCurrency(finalTotal)}</span>
          </div>

          <div className="bg-white/80 p-4 rounded-xl border border-brand-beige flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <p className="text-[9.5px] text-brand-gray leading-relaxed">
              <strong>Protección Transaccional</strong>: El pago unificado se retiene de forma neutral en Mercado Pago hasta el montaje efectivo del evento en tu locación.
            </p>
          </div>
        </div>

        {/* Col 7: Active form / Checkout Simulator */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          
          {isPaid ? (
            /* PAYMENT APPROVED SUCCESS VIEW */
            <div className="py-8 text-center space-y-5 animate-fade-in my-auto">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 border-2 border-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9 animate-pulse" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-lg font-serif-elegant font-bold text-brand-brown">
                  ¡Contratación Exitosa!
                </h4>
                <p className="text-xs text-brand-gray max-w-md mx-auto leading-relaxed">
                  Registramos la acreditación de tu seña por <strong className="text-emerald-700 font-mono">{formatCurrency(finalTotal * 0.3)}</strong> (30% de reserva). Tus proveedores han comenzado a preparar la utilería de autor con el logotipo de <strong className="font-serif-elegant">"{config.hostName}"</strong>.
                </p>
              </div>

              <div className="bg-brand-bg/50 p-3.5 rounded-lg border border-brand-beige border-dashed inline-block text-left">
                <p className="text-[10px] font-mono font-semibold text-brand-brown">
                  📝 Códigos de Reserva del Ecosistema:<br />
                  <span className="text-brand-gray">· Vajilla & Deco: FM-DEC-202615<br />· Catering: FM-CAT-908253</span>
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onNavigateToInvitations}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-[#2D6A4F] hover:bg-[#1C4E35] text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-all shadow-md cursor-pointer duration-200"
                >
                  <span>Siguiente Paso: Invitación Digital ✨</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* PAYMENT PENDING CHECKOUT FORM */
            <form onSubmit={handlePay} className="space-y-5">
              
              {/* Payment switch buttons */}
              <div className="grid grid-cols-2 gap-2 bg-brand-bg p-1 rounded-lg border border-brand-beige">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`py-2 px-3 rounded text-[10.5px] uppercase font-bold tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    paymentMethod === "card"
                      ? "bg-white text-brand-terracotta shadow-xs border border-brand-beige"
                      : "text-brand-brown/70 hover:text-brand-brown"
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Tarjeta</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setPaymentMethod("transfer")}
                  className={`py-2 px-3 rounded text-[10.5px] uppercase font-bold tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    paymentMethod === "transfer"
                      ? "bg-white text-brand-terracotta shadow-xs border border-brand-beige"
                      : "text-brand-brown/70 hover:text-brand-brown"
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Transferencia / Alias</span>
                </button>
              </div>

              {paymentMethod === "card" ? (
                /* CREDIT CARD FIELDS */
                <div className="space-y-3">
                  <div>
                    <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown mb-1">
                      Número de Tarjeta (Mundial o Local)
                    </label>
                    <input
                      type="text"
                      placeholder="4556 1234 5678 9012"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded-md p-2.5 focus:outline-none focus:border-brand-terracotta font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown mb-1">
                      Nombre Completo (en la tarjeta)
                    </label>
                    <input
                      type="text"
                      placeholder="MATIAS FERNANDEZ"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded-md p-2.5 focus:outline-none focus:border-brand-terracotta"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown mb-1">
                        Vecimiento
                      </label>
                      <input
                        type="text"
                        placeholder="MM / AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded-md p-2.5 focus:outline-none focus:border-brand-terracotta font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[9.5px] font-bold uppercase tracking-wider text-brand-brown mb-1">
                        Código CVV
                      </label>
                      <input
                        type="password"
                        placeholder="•••"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-brand-bg border border-brand-beige text-xs text-brand-brown rounded-md p-2.5 focus:outline-none focus:border-brand-terracotta font-mono"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* BANK TRANSFER BANK ACCOUNT DETAILS */
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-beige space-y-3 text-xs leading-relaxed text-brand-brown">
                  <p className="font-semibold text-[11px] text-brand-terracotta uppercase tracking-[0.05em]">Soporte de Cuentas Directas</p>
                  <div>
                    <span className="block text-[9px] text-brand-gray uppercase tracking-wider">Alias Mercado Pago</span>
                    <span className="block font-mono font-bold text-sm bg-white border border-brand-beige py-1.5 px-3 rounded mt-0.5 select-all">
                      fiesta.medida.mp
                    </span>
                  </div>
                  
                  <div>
                    <span className="block text-[9px] text-brand-gray uppercase tracking-wider">CBU o CVU Banco Industrial</span>
                    <span className="block font-mono font-semibold text-xs bg-white border border-brand-beige py-1.5 px-3 rounded mt-0.5 select-all text-ellipsis overflow-hidden">
                      0000003100029381749281
                    </span>
                  </div>

                  <p className="text-[9.5px] text-brand-gray mt-1 leading-snug">
                    Transferí la seña equivalente al 30% del presupuesto unificado. Una vez enviada, presioná el botón de confirmación abajo para simular tu recepción automatizada en tiempo real.
                  </p>
                </div>
              )}

              {/* Submit Triggering Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 bg-brand-brown hover:bg-brand-terracotta text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md relative overflow-hidden flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Procesando pago seguro...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Abonar evento ({formatCurrency(finalTotal * 0.3)} en Seña)</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-brand-gray text-center leading-normal">
                Procesamiento encriptado de 256 bits · Resguardo absoluto contra fallos técnicos.
              </p>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
