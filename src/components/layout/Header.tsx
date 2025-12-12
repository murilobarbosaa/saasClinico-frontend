import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Calendar, FileText, ClipboardList, BarChart3, PlusSquare } from "lucide-react";
import { Link } from "react-router-dom";
import clsx from "clsx";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const resources = [
    {
      title: "Agenda Dermatológica",
      description: "Reduza as faltas, aumente a lucratividade.",
      icon: Calendar,
      color: "text-primary",
    },
    {
      title: "Prontuário Dermatológico",
      description: "Troque as fichas de papel por um prontuário digital completo.",
      icon: FileText,
      color: "text-primary",
    },
    {
      title: "Anamnese Inteligente",
      description: "Envie a anamnese para seu paciente responder.",
      icon: ClipboardList,
      color: "text-primary",
    },
    {
      title: "Controle Financeiro",
      description: "Monitore seu caixa, evite inadimplência e muito mais.",
      icon: BarChart3,
      color: "text-primary",
    },
    {
      title: "Receituário Digital",
      description: "Adote o receituário digital e garanta economia e praticidade.",
      icon: PlusSquare,
      color: "text-primary",
    },
  ];

  return (
    <header className={clsx("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isScrolled ? "bg-white/70 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5")}>
      <div className="container mx-auto px-4 md:px-6 flex justify-center">
        {/* Desktop Navigation */}
        <div className="flex-1 flex justify-center max-w-7xl">
          <nav className="hidden md:flex items-center justify-between w-full">
            {/* Logo */}
            <Link to="/" className="text-3xl font-bold text-primary">
              SaaSClínico
            </Link>

            {/* Center: Nav + Phone */}
            <div className="flex items-center gap-8 -ml-16">
              <Link to="/" className="text-lg text-text-secondary hover:text-primary transition-colors font-medium py-4">
                Home
              </Link>

              <div className="relative group h-full flex items-center">
                <button className="flex items-center gap-1 text-lg text-text-secondary hover:text-primary transition-colors font-medium py-4 cursor-pointer">
                  Recursos
                  <ChevronDown className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-180" />
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-80 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                    {resources.map((item) => (
                      <Link key={item.title} to="#" className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors group/item">
                        <div className={`${item.color} mt-1`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary text-sm group-hover/item:text-primary transition-colors">{item.title}</h4>
                          <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{item.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="#" className="text-lg text-text-secondary hover:text-primary transition-colors font-medium py-4">
                Planos
              </Link>
              <Link to="#" className="text-lg text-text-secondary hover:text-primary transition-colors font-medium py-4">
                Blog
              </Link>
              <span className="text-lg text-text-secondary font-medium">(31) 4042-0882</span>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-8">
              <Link to="/auth/login" className="text-lg text-text-secondary hover:text-primary font-medium transition-colors">
                Entrar
              </Link>
              <Link to="/register" className="bg-primary hover:bg-primary-hover text-white px-5 py-3 rounded-lg font-semibold transition-all shadow-sm text-base">
                Testar grátis
              </Link>
            </div>
          </nav>
        </div>

        {/* Mobile Logo */}
        <Link to="/" className="md:hidden text-2xl font-bold text-primary mr-auto">
          SaaSClínico
        </Link>

        {/* Right Actions (Mobile Only) */}
        <div className="md:hidden"></div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-text-secondary ml-auto" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg md:hidden p-4 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
          <Link to="/" className="text-text-secondary font-medium">
            Home
          </Link>
          <div className="flex flex-col gap-2 pl-4 border-l-2 border-gray-100">
            <span className="text-sm text-gray-400 uppercase font-bold mb-2">Recursos</span>
            {resources.map((item) => (
              <Link key={item.title} to="#" className="flex gap-3 py-2 text-text-secondary hover:text-primary">
                <item.icon className="w-5 h-5 opacity-70" />
                <span className="font-medium text-sm">{item.title}</span>
              </Link>
            ))}
          </div>
          <Link to="#" className="text-text-secondary font-medium">
            Planos
          </Link>
          <Link to="#" className="text-text-secondary font-medium">
            Blog
          </Link>
          <hr className="border-gray-100" />
          <Link to="/auth/login" className="text-center text-primary font-medium">
            Entrar
          </Link>
          <Link to="/register" className="bg-primary text-white text-center py-3 rounded-lg font-medium">
            Testar grátis
          </Link>
        </div>
      )}
    </header>
  );
};
