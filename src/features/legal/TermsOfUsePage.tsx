import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Footer } from "../../components/layout/Footer";

export const TermsOfUsePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 via-white to-secondary/5 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-text-primary mb-4 tracking-tight leading-[1.1]">Termos de Uso</h1>
          <p className="text-text-secondary text-lg">Última atualização: 12 de dezembro de 2025</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="mb-12">
              <p className="text-text-secondary leading-relaxed">Bem-vindo ao SaaSClínico! Estes Termos de Uso regulam o acesso e a utilização da plataforma SaaSClínico, incluindo todos os serviços, funcionalidades e conteúdos disponibilizados. Ao acessar ou utilizar nossa plataforma, você concorda integralmente com estes termos.</p>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                Definições
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  <strong className="text-text-primary">Plataforma:</strong> Sistema SaaSClínico, acessível via web e aplicativos móveis, destinado à gestão de clínicas e consultórios de saúde.
                </p>
                <p>
                  <strong className="text-text-primary">Usuário:</strong> Pessoa física ou jurídica que acessa e utiliza a Plataforma, seja como administrador, profissional de saúde ou paciente.
                </p>
                <p>
                  <strong className="text-text-primary">Conta:</strong> Registro único e pessoal que permite o acesso aos serviços da Plataforma.
                </p>
                <p>
                  <strong className="text-text-primary">Dados:</strong> Informações inseridas, processadas ou armazenadas na Plataforma pelos Usuários.
                </p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                Aceitação dos Termos
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Ao criar uma conta ou acessar a Plataforma, você declara ter lido, compreendido e aceito integralmente estes Termos de Uso, bem como nossa Política de Privacidade.</p>
                <p>Caso não concorde com qualquer disposição, você não deverá utilizar nossos serviços. A continuidade do uso após alterações nos termos implica aceitação das modificações.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">3</span>
                Cadastro e Conta
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Para utilizar a Plataforma, é necessário criar uma conta fornecendo informações verdadeiras, completas e atualizadas. O Usuário é responsável por:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Manter a confidencialidade de suas credenciais de acesso;</li>
                  <li>Atualizar seus dados cadastrais sempre que necessário;</li>
                  <li>Todas as atividades realizadas em sua conta;</li>
                  <li>Notificar imediatamente sobre qualquer uso não autorizado.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">4</span>
                Uso da Plataforma
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O Usuário compromete-se a utilizar a Plataforma de forma ética, legal e em conformidade com a legislação aplicável, incluindo a Lei Geral de Proteção de Dados (LGPD) e as normas do Conselho Federal de Medicina.</p>
                <p className="font-medium text-text-primary">É expressamente proibido:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Utilizar a Plataforma para fins ilícitos ou não autorizados;</li>
                  <li>Tentar acessar áreas restritas ou sistemas não autorizados;</li>
                  <li>Compartilhar credenciais de acesso com terceiros;</li>
                  <li>Inserir conteúdo malicioso, vírus ou código prejudicial;</li>
                  <li>Violar direitos de propriedade intelectual;</li>
                  <li>Praticar engenharia reversa ou tentativas de descompilar o sistema.</li>
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">5</span>
                Proteção de Dados
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O SaaSClínico adota medidas técnicas e organizacionais para proteger os dados pessoais e clínicos dos usuários, em conformidade com a LGPD (Lei nº 13.709/2018).</p>
                <p>Os dados de saúde são tratados como dados sensíveis e recebem proteção adicional, incluindo criptografia em trânsito e em repouso, controle de acesso baseado em funções e auditoria de acessos.</p>
                <p>
                  Para mais detalhes sobre como tratamos seus dados, consulte nossa{" "}
                  <Link to="/politica-de-privacidade" className="text-primary hover:underline">
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">6</span>
                Propriedade Intelectual
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Todo o conteúdo da Plataforma, incluindo mas não limitado a textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads digitais e compilações de dados, é de propriedade exclusiva do SaaSClínico ou de seus licenciadores.</p>
                <p>A utilização da Plataforma não confere ao Usuário qualquer direito de propriedade intelectual sobre o sistema ou seu conteúdo.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">7</span>
                Pagamentos e Assinaturas
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O acesso a determinadas funcionalidades está condicionado à contratação de planos pagos. Os valores, condições de pagamento e funcionalidades de cada plano estão disponíveis na página de preços.</p>
                <p>O não pagamento nas datas acordadas poderá resultar na suspensão ou cancelamento do acesso às funcionalidades premium, sem prejuízo da cobrança dos valores devidos.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">8</span>
                Limitação de Responsabilidade
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O SaaSClínico é uma ferramenta de gestão e não substitui o julgamento profissional de saúde. A responsabilidade por diagnósticos, tratamentos e decisões clínicas é exclusivamente do profissional de saúde.</p>
                <p>Não nos responsabilizamos por danos indiretos, incidentais, especiais ou consequenciais decorrentes do uso ou impossibilidade de uso da Plataforma.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">9</span>
                Rescisão
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>O Usuário pode cancelar sua conta a qualquer momento através das configurações da Plataforma ou entrando em contato com nosso suporte.</p>
                <p>O SaaSClínico reserva-se o direito de suspender ou encerrar contas que violem estes Termos de Uso, sem aviso prévio e sem direito a reembolso.</p>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-bold">10</span>
                Disposições Gerais
              </h2>
              <div className="pl-11 space-y-4 text-text-secondary leading-relaxed">
                <p>Estes Termos constituem o acordo integral entre o Usuário e o SaaSClínico. A invalidade de qualquer disposição não afetará as demais.</p>
                <p>Este documento é regido pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias.</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mt-12">
              <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">Dúvidas ou Sugestões?</h2>
              <p className="text-text-secondary leading-relaxed mb-4">Se você tiver qualquer dúvida sobre estes Termos de Uso, entre em contato conosco:</p>
              <div className="space-y-2 text-text-secondary">
                <p>
                  <strong className="text-text-primary">E-mail:</strong>{" "}
                  <a href="mailto:contato@saasclinico.com.br" className="text-primary hover:underline">
                    contato@saasclinico.com.br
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
