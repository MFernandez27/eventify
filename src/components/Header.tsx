import React, { useState } from "react";
import { Sparkles, Menu, X, Calendar, PhoneCall } from "lucide-react";

interface HeaderProps {
  onCreateEventClick: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onCreateEventClick, onNavigate, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Check if we are currently inside the wizard workflow
  const isInsideWizard = [
    "creador-seccion",
    "servicios-seccion",
    "visualizador-seccion",
    "presupuesto-seccion",
    "invitaciones-seccion"
  ].includes(activeSection);

  const navigationItems = isInsideWizard
    ? [
        { label: "← Inicio", target: "inicio" },
        { label: "Creador", target: "creador-seccion" },
        { label: "Servicios", target: "servicios-seccion" },
        { label: "Visualizador", target: "visualizador-seccion" },
        { label: "Presupuesto", target: "presupuesto-seccion" },
        { label: "Invitaciones", target: "invitaciones-seccion" }
      ]
    : [
        { label: "Inicio", target: "inicio" },
        { label: "Cómo funciona", target: "como-funcionamiento" }
      ];

  const handleLinkClick = (target: string) => {
    onNavigate(target);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-bg/95 backdrop-blur-md border-b border-brand-beige transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - Eventify */}
          <div 
            onClick={() => handleLinkClick("inicio")}
            className="flex items-center space-x-2 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white transition-transform group-hover:scale-105">
              <span className="font-serif text-lg font-bold italic lowercase -mt-0.5">e</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-black tracking-tight text-black lowercase leading-none">
                eventify
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-brand-terracotta font-mono font-bold leading-none mt-1">
                Festejos únicos
              </span>
            </div>
          </div>

          {/* Desktop Navigation Linkages */}
          <nav className="hidden lg:flex items-center space-x-1 h-full">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleLinkClick(item.target)}
                  className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-150 rounded-md ${
                    isActive
                      ? "text-blue-600 bg-blue-50/70 shadow-2xs border-b-2 border-blue-600 rounded-b-none font-bold"
                      : "text-brand-brown/85 hover:text-blue-500 hover:bg-brand-beige/20"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Call-to-action Button */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onCreateEventClick}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-widest bg-brand-terracotta text-white rounded shadow-sm hover:bg-brand-brown hover:scale-[1.02] transition-all cursor-pointer flex items-center space-x-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Crear mi evento</span>
            </button>
          </div>

          {/* Mobile menu panel toggler */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-brown p-2 hover:bg-brand-beige/35 rounded-md focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-brand-bg border-b border-brand-beige shadow-lg">
          <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleLinkClick(item.target)}
                  className={`block w-full px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-md ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-bold border-l-4 border-blue-600"
                      : "text-brand-brown hover:bg-brand-beige/40"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  onCreateEventClick();
                  setIsOpen(false);
                }}
                className="w-full py-3 text-xs font-bold uppercase tracking-widest bg-brand-terracotta text-white rounded shadow-md hover:bg-brand-brown transition-colors"
              >
                Crear mi evento
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
