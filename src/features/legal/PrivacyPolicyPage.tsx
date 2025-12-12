import React, { useEffect } from "react";
import { Footer } from "../../components/layout/Footer";

export const PrivacyPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 via-white to-secondary/5 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4 tracking-tight leading-[1.1]">Política de Privacidade</h1>
          <p className="text-text-secondary text-lg">Última atualização: 12 de dezembro de 2025</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="mb-12">
              <p className="text-text-secondary leading-relaxed">A sua privacidade é importante para nós. Esta Política de Privacidade descreve como o SaaSClínico coleta, usa, armazena e protege suas informações pessoais quando você utiliza nossa plataforma. Ao utilizar nossos serviços, você concorda com as práticas descritas neste documento.</p>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                Dados que Coletamos
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p className="font-medium text-text-primary">Dados fornecidos por você:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Dados de cadastro: nome, e-mail, telefone, CPF/CNPJ, endereço;</li>
                  <li>Dados profissionais: CRM, especialidade, dados da clínica;</li>
                  <li>Dados de pacientes: informações clínicas, prontuários, anamneses;</li>
                  <li>Dados de pagamento: informações de cartão e faturamento.</li>
                </ul>
                <p className="font-medium text-text-primary mt-6">Dados coletados automaticamente:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Endereço IP e dados de localização;</li>
                  <li>Informações do dispositivo e navegador;</li>
                  <li>Cookies e tecnologias similares;</li>
                  <li>Logs de acesso e navegação na plataforma.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                Como Utilizamos seus Dados
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Utilizamos seus dados pessoais para as seguintes finalidades:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Fornecer e manter nossos serviços;</li>
                  <li>Processar pagamentos e gerenciar assinaturas;</li>
                  <li>Enviar comunicações sobre a plataforma;</li>
                  <li>Melhorar e personalizar a experiência do usuário;</li>
                  <li>Cumprir obrigações legais e regulatórias;</li>
                  <li>Prevenir fraudes e garantir a segurança;</li>
                  <li>Realizar análises e pesquisas para aprimoramento do serviço.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">3</span>
                Base Legal para Tratamento
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O tratamento dos seus dados é realizado com base nas seguintes hipóteses legais previstas na LGPD:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-text-primary">Execução de contrato:</strong> para prestação dos serviços contratados;
                  </li>
                  <li>
                    <strong className="text-text-primary">Consentimento:</strong> para comunicações de marketing e cookies não essenciais;
                  </li>
                  <li>
                    <strong className="text-text-primary">Obrigação legal:</strong> para cumprimento de exigências legais e regulatórias;
                  </li>
                  <li>
                    <strong className="text-text-primary">Legítimo interesse:</strong> para melhoria dos serviços e prevenção de fraudes.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">4</span>
                Compartilhamento de Dados
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Podemos compartilhar seus dados com:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-text-primary">Prestadores de serviços:</strong> empresas que nos auxiliam na operação (hospedagem, pagamentos, e-mail);
                  </li>
                  <li>
                    <strong className="text-text-primary">Parceiros comerciais:</strong> mediante seu consentimento expresso;
                  </li>
                  <li>
                    <strong className="text-text-primary">Autoridades públicas:</strong> quando exigido por lei ou ordem judicial;
                  </li>
                  <li>
                    <strong className="text-text-primary">Empresas do grupo:</strong> para fins administrativos internos.
                  </li>
                </ul>
                <p className="mt-4">Nunca vendemos seus dados pessoais a terceiros.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">5</span>
                Proteção de Dados de Saúde
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Reconhecemos que dados de saúde são dados sensíveis e merecem proteção especial. Por isso, adotamos medidas adicionais:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Criptografia de ponta a ponta para dados em trânsito e em repouso;</li>
                  <li>Controle de acesso baseado em funções (RBAC);</li>
                  <li>Logs de auditoria para rastreamento de acessos;</li>
                  <li>Backups automáticos e redundância de dados;</li>
                  <li>Conformidade com as normas do CFM e LGPD.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">6</span>
                Cookies e Tecnologias Similares
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Utilizamos cookies para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-text-primary">Cookies essenciais:</strong> necessários para funcionamento da plataforma;
                  </li>
                  <li>
                    <strong className="text-text-primary">Cookies de desempenho:</strong> para analisar como você usa nosso serviço;
                  </li>
                  <li>
                    <strong className="text-text-primary">Cookies de funcionalidade:</strong> para lembrar suas preferências;
                  </li>
                  <li>
                    <strong className="text-text-primary">Cookies de marketing:</strong> para personalizar anúncios (mediante consentimento).
                  </li>
                </ul>
                <p className="mt-4">Você pode gerenciar suas preferências de cookies através das configurações do seu navegador.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">7</span>
                Seus Direitos
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Conforme a LGPD, você tem direito a:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-text-primary">Acesso:</strong> solicitar cópia dos seus dados pessoais;
                  </li>
                  <li>
                    <strong className="text-text-primary">Correção:</strong> corrigir dados incompletos ou desatualizados;
                  </li>
                  <li>
                    <strong className="text-text-primary">Eliminação:</strong> solicitar exclusão de dados desnecessários;
                  </li>
                  <li>
                    <strong className="text-text-primary">Portabilidade:</strong> transferir seus dados para outro fornecedor;
                  </li>
                  <li>
                    <strong className="text-text-primary">Revogação:</strong> retirar consentimento a qualquer momento;
                  </li>
                  <li>
                    <strong className="text-text-primary">Oposição:</strong> opor-se a tratamentos baseados em legítimo interesse;
                  </li>
                  <li>
                    <strong className="text-text-primary">Informação:</strong> saber com quem seus dados foram compartilhados.
                  </li>
                </ul>
                <p className="mt-4">Para exercer seus direitos, entre em contato através do e-mail: privacidade@saasclinico.com.br</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">8</span>
                Retenção de Dados
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Mantemos seus dados pelo tempo necessário para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Cumprir as finalidades para as quais foram coletados;</li>
                  <li>Atender obrigações legais e regulatórias;</li>
                  <li>Exercer direitos em processos judiciais ou administrativos.</li>
                </ul>
                <p className="mt-4">Dados de prontuários médicos são mantidos pelo prazo mínimo de 20 anos, conforme exigência do CFM.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">9</span>
                Segurança da Informação
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Implementamos medidas técnicas e organizacionais para proteger seus dados:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Criptografia SSL/TLS em todas as comunicações;</li>
                  <li>Firewalls e sistemas de detecção de intrusão;</li>
                  <li>Autenticação multifator (MFA);</li>
                  <li>Testes regulares de segurança e vulnerabilidades;</li>
                  <li>Treinamento de equipe em proteção de dados.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">10</span>
                Alterações nesta Política
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Podemos atualizar esta Política de Privacidade periodicamente. Quando fizermos alterações significativas, notificaremos você por e-mail ou através de aviso destacado na plataforma.</p>
                <p>Recomendamos que você revise esta política regularmente para se manter informado sobre como protegemos suas informações.</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mt-12">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">Encarregado de Proteção de Dados (DPO)</h2>
              <p className="text-text-secondary leading-relaxed mb-4">Para questões relacionadas à privacidade e proteção de dados, entre em contato com nosso DPO:</p>
              <div className="space-y-2 text-text-secondary">
                <p>
                  <strong className="text-text-primary">E-mail:</strong>{" "}
                  <a href="mailto:privacidade@saasclinico.com.br" className="text-primary hover:underline">
                    privacidade@saasclinico.com.br
                  </a>
                </p>
                <p>
                  <strong className="text-text-primary">Horário de atendimento:</strong> Segunda a sexta, das 9h às 18h
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
