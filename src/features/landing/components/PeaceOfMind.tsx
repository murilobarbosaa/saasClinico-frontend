import React from 'react';

export const PeaceOfMind = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-8">
          Organização que traz paz
        </h2>
        <p className="text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto">
          Esqueça o que você já viu sobre software médico. O SaaSClínico é a solução ideal para transformar a gestão do seu consultório, seja ele pequeno ou grande. Com funcionalidades avançadas e uma interface intuitiva que garante uma curva de adaptação extremamente curta.
        </p>
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] border-b border-gray-100"></div>
    </section>
  );
};

