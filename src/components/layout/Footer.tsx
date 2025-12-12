import React from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100 flex flex-col items-center mt-auto">
      <div className="container mx-auto px-4 md:px-6 w-full max-w-7xl">
        {/* Top Section - Identity */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16 w-full">
          <Link to="/" className="text-3xl font-heading font-bold text-primary">
            SaaSClínico
          </Link>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 w-full">
          {/* Suporte */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-gray-400 text-sm tracking-wide">Suporte</h4>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Pedir demonstração
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Tire suas dúvidas
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Central de ajuda
            </Link>
          </div>

          {/* Institucional */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-gray-400 text-sm tracking-wide">Institucional</h4>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Sobre nós
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Blog
            </Link>
          </div>

          {/* Produto */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-gray-400 text-sm tracking-wide">Produto</h4>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Planos e preços
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Contrato Digital
            </Link>
          </div>

          {/* Recursos Col 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-bold text-gray-400 text-sm tracking-wide">Recursos</h4>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Agenda Dermatológica
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Prontuário Digital
            </Link>
            <Link to="#" className="text-text-secondary hover:text-primary transition-colors text-sm font-medium">
              Anamnese Inteligente
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 pb-12">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-gray-400 text-sm">© 2025 SaaSClínico - Todos os direitos reservados</p>
            <div className="flex gap-6 text-sm">
              <Link to="/termos-de-uso" className="text-gray-400 hover:text-primary transition-colors">
                Termos de uso
              </Link>
              <Link to="/politica-de-privacidade" className="text-gray-400 hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-300 hover:text-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
