import React from 'react';
import { Calendar, FileText, Pill, ClipboardCheck, Globe, DollarSign, Camera, Users } from 'lucide-react';

const FeatureBlock = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  reverse = false, 
  imageSrc 
}: { 
  title: string, 
  subtitle: string, 
  description: string, 
  icon: any, 
  reverse?: boolean, 
  imageSrc?: string 
}) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 py-16 lg:py-24`}>
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider">
          <Icon className="w-5 h-5" />
          {subtitle}
        </div>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary">{title}</h2>
        <p className="text-lg text-text-secondary leading-relaxed">{description}</p>
        
        <ul className="space-y-3 pt-4">
             <li className="flex items-center gap-3 text-text-secondary">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <span>Recurso exclusivo e otimizado</span>
             </li>
        </ul>
      </div>
      <div className="flex-1 w-full">
        <div className="bg-gray-100 rounded-2xl aspect-video w-full flex items-center justify-center text-gray-400 font-bold text-xl border-2 border-dashed border-gray-300">
          {imageSrc ? <img src={imageSrc} alt={title} className="w-full h-full object-cover rounded-2xl" /> : 'Interface Preview'}
        </div>
      </div>
    </div>
  );
};

export const Features = () => {
  return (
    <section className="container mx-auto px-4 md:px-6 pb-24 flex flex-col items-center">
      <div className="w-full max-w-7xl">
      
      <FeatureBlock
        icon={Calendar}
        subtitle="Agenda"
        title="Agenda Médica Inteligente"
        description="Confirmação automática de consultas via SMS/WhatsApp e E-mail. Gerencie lista de espera e tenha controle total de sessões para procedimentos estéticos (como pacotes de laser ou peeling), integrado ao agendamento online."
      />

      <FeatureBlock
        reverse
        icon={Users}
        subtitle="Prontuário"
        title="Prontuário Dermatológico Digital"
        description="Prontuário 100% em nuvem com Mapa Corporal (Body Map) interativo para marcar lesões e aplicações (toxina botulínica, preenchedores). Inclui ferramenta de comparativo 'Antes e Depois' e armazenamento ilimitado de fotos em alta resolução."
      />

      <FeatureBlock
        icon={Pill}
        subtitle="Prescrição"
        title="Prescrição e Receituário Digital"
        description="Emissão ágil de receitas com banco de dados de medicamentos e fórmulas magistrais comuns na dermatologia. Gere atestados e termos de consentimento com assinatura eletrônica, eliminando a papelada física."
      />

      <FeatureBlock
        reverse
        icon={ClipboardCheck}
        subtitle="Anamnese"
        title="Anamnese Dermatológica Prévia"
        description="Permita que o paciente preencha a anamnese pelo celular antes mesmo da consulta, focando em histórico de alergias, exposição solar e rotina de skincare, tudo com assinatura digital."
      />

      <FeatureBlock
        icon={Globe}
        subtitle="Marketing"
        title="Site para Dermatologistas"
        description="Tenha seu próprio site ou página de perfil profissional com link de agendamento integrado, biografia completa e uma vitrine elegante dos seus procedimentos estéticos e clínicos."
      />

      </div>
    </section>
  );
};

