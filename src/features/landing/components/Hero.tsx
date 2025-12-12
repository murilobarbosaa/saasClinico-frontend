import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-primary-light/10 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6 flex justify-center">
        <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="flex flex-col items-start text-left">
            {/* Novidade Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/10 rounded-full px-4 py-1.5 mb-8">
              <span className="bg-white text-primary border border-primary/20 text-xs font-bold px-2 py-0.5 rounded-full">Novidade</span>
              <span className="text-primary font-medium text-sm">Gerencie pacientes no nosso mais novo CRM</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-6 tracking-tight leading-[1.1]">O software dermatológico mais completo para sua clínica</h1>

            <p className="text-lg text-text-secondary mb-10 leading-relaxed max-w-xl">Administrar uma clínica de dermatologia e estética não é fácil. Enquanto outros softwares mais atrapalham do que ajudam, com o SaaSClínico é diferente, simplesmente funciona!</p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-primary text-white text-lg font-bold rounded-lg shadow-lg hover:bg-primary-hover hover:-translate-y-0.5 transition-all duration-200 text-center">
                Começar de graça
              </Link>
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-white text-text-secondary border border-gray-200 text-lg font-medium rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-center">
                Conversar com especialista
              </Link>
            </div>

            <p className="mt-6 text-sm text-text-secondary flex items-center gap-1">
              Sem fidelidade. Cancele quando quiser <Heart className="w-4 h-4 text-primary fill-primary" />
            </p>
          </div>

          {/* Right Image Placeholder */}
          <div className="flex-1 w-full">
            <div className="bg-gray-100 rounded-2xl aspect-video w-full flex items-center justify-center text-gray-400 font-bold text-xl border-2 border-dashed border-gray-300">Interface Preview</div>
          </div>
        </div>
      </div>
    </section>
  );
};
