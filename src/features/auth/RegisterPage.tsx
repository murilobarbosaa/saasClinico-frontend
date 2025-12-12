import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, X } from "lucide-react";

export const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [howDidYouHear, setHowDidYouHear] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
    console.log({ email, name, phone, password, role, howDidYouHear });
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-6">
            <Link to="/" className="text-3xl md:text-4xl font-heading font-bold text-primary">
              SaaSClínico
            </Link>
          </div>

          <div className="text-center mb-6">
            <p className="text-text-secondary">
              <strong className="text-primary">Teste de graça por 7 dias.</strong> Não é necessário informar um cartão de crédito para começar, pague somente se gostar.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1">
                  E-mail
                </label>
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@email.com" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1">
                    Seu nome
                  </label>
                  <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Leandro Martins" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" required />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-1">
                    WhatsApp ou Celular
                  </label>
                  <input type="tel" id="phone" value={phone} onChange={handlePhoneChange} placeholder="(00) 00000-0000" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1">
                    Senha
                  </label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" minLength={6} required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-primary mb-1">
                    Confirmar senha
                  </label>
                  <div className="relative">
                    <input type={showConfirmPassword ? "text" : "password"} id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirme sua senha" className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" minLength={6} required />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-text-primary mb-1">
                    Sua função/atuação
                  </label>
                  <div className="relative">
                    <select id="role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary appearance-none cursor-pointer bg-white" required>
                      <option value="" disabled>
                        Selecione...
                      </option>
                      <option value="medico">Médico(a)</option>
                      <option value="secretaria">Secretária</option>
                      <option value="administrador">Administrador(a)</option>
                      <option value="enfermeiro">Enfermeiro(a)</option>
                      <option value="outro">Outro</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="howDidYouHear" className="block text-sm font-medium text-text-primary mb-1">
                    Como nos conheceu?
                  </label>
                  <div className="relative">
                    <select id="howDidYouHear" value={howDidYouHear} onChange={(e) => setHowDidYouHear(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary appearance-none cursor-pointer bg-white" required>
                      <option value="" disabled>
                        Selecione...
                      </option>
                      <option value="google">Google</option>
                      <option value="instagram">Instagram</option>
                      <option value="facebook">Facebook</option>
                      <option value="youtube">YouTube</option>
                      <option value="indicacao">Indicação de colega</option>
                      <option value="outro">Outro</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-text-secondary">
                Ao clicar em "Iniciar teste" você está concordando com nossos{" "}
                <button type="button" onClick={() => setIsTermsModalOpen(true)} className="text-primary hover:underline font-medium cursor-pointer">
                  termos de uso
                </button>
                .
              </p>

              <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-lg font-semibold transition-colors shadow-sm">
                Iniciar teste
              </button>
            </form>
          </div>

          <div className="text-center mt-6">
            <p className="text-text-secondary">
              Já tem uma conta?{" "}
              <Link to="/auth/login" className="text-primary hover:underline font-medium">
                Entrar
              </Link>
            </p>
          </div>
        </div>
      </div>

      {isTermsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setIsTermsModalOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-text-primary">Termos de Uso</h2>
              <button onClick={() => setIsTermsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <p className="text-text-secondary leading-relaxed">Bem-vindo ao SaaSClínico! Estes Termos de Uso regulam o acesso e a utilização da plataforma SaaSClínico, incluindo todos os serviços, funcionalidades e conteúdos disponibilizados. Ao acessar ou utilizar nossa plataforma, você concorda integralmente com estes termos.</p>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">1. Definições</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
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

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">2. Aceitação dos Termos</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>Ao criar uma conta ou acessar a Plataforma, você declara ter lido, compreendido e aceito integralmente estes Termos de Uso, bem como nossa Política de Privacidade.</p>
                  <p>Caso não concorde com qualquer disposição, você não deverá utilizar nossos serviços. A continuidade do uso após alterações nos termos implica aceitação das modificações.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">3. Cadastro e Conta</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>Para utilizar a Plataforma, é necessário criar uma conta fornecendo informações verdadeiras, completas e atualizadas. O Usuário é responsável por:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Manter a confidencialidade de suas credenciais de acesso;</li>
                    <li>Atualizar seus dados cadastrais sempre que necessário;</li>
                    <li>Todas as atividades realizadas em sua conta;</li>
                    <li>Notificar imediatamente sobre qualquer uso não autorizado.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">4. Uso da Plataforma</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>O Usuário compromete-se a utilizar a Plataforma de forma ética, legal e em conformidade com a legislação aplicável, incluindo a Lei Geral de Proteção de Dados (LGPD) e as normas do Conselho Federal de Medicina.</p>
                  <p className="font-medium text-text-primary">É expressamente proibido:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Utilizar a Plataforma para fins ilícitos ou não autorizados;</li>
                    <li>Tentar acessar áreas restritas ou sistemas não autorizados;</li>
                    <li>Compartilhar credenciais de acesso com terceiros;</li>
                    <li>Inserir conteúdo malicioso, vírus ou código prejudicial;</li>
                    <li>Violar direitos de propriedade intelectual;</li>
                    <li>Praticar engenharia reversa ou tentativas de descompilar o sistema.</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">5. Proteção de Dados</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>O SaaSClínico adota medidas técnicas e organizacionais para proteger os dados pessoais e clínicos dos usuários, em conformidade com a LGPD (Lei nº 13.709/2018).</p>
                  <p>Os dados de saúde são tratados como dados sensíveis e recebem proteção adicional, incluindo criptografia em trânsito e em repouso, controle de acesso baseado em funções e auditoria de acessos.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">6. Propriedade Intelectual</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>Todo o conteúdo da Plataforma, incluindo mas não limitado a textos, gráficos, logotipos, ícones, imagens, clipes de áudio, downloads digitais e compilações de dados, é de propriedade exclusiva do SaaSClínico ou de seus licenciadores.</p>
                  <p>A utilização da Plataforma não confere ao Usuário qualquer direito de propriedade intelectual sobre o sistema ou seu conteúdo.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">7. Pagamentos e Assinaturas</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>O acesso a determinadas funcionalidades está condicionado à contratação de planos pagos. Os valores, condições de pagamento e funcionalidades de cada plano estão disponíveis na página de preços.</p>
                  <p>O não pagamento nas datas acordadas poderá resultar na suspensão ou cancelamento do acesso às funcionalidades premium, sem prejuízo da cobrança dos valores devidos.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">8. Limitação de Responsabilidade</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>O SaaSClínico é uma ferramenta de gestão e não substitui o julgamento profissional de saúde. A responsabilidade por diagnósticos, tratamentos e decisões clínicas é exclusivamente do profissional de saúde.</p>
                  <p>Não nos responsabilizamos por danos indiretos, incidentais, especiais ou consequenciais decorrentes do uso ou impossibilidade de uso da Plataforma.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">9. Rescisão</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>O Usuário pode cancelar sua conta a qualquer momento através das configurações da Plataforma ou entrando em contato com nosso suporte.</p>
                  <p>O SaaSClínico reserva-se o direito de suspender ou encerrar contas que violem estes Termos de Uso, sem aviso prévio e sem direito a reembolso.</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-heading font-bold text-text-primary mb-3">10. Disposições Gerais</h3>
                <div className="space-y-2 text-text-secondary leading-relaxed">
                  <p>Estes Termos constituem o acordo integral entre o Usuário e o SaaSClínico. A invalidade de qualquer disposição não afetará as demais.</p>
                  <p>Este documento é regido pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de São Paulo/SP para dirimir quaisquer controvérsias.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-text-secondary">
                  Para informações detalhadas sobre como o SaaSClínico trata sua privacidade, consulte nossa{" "}
                  <a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                    Política de Privacidade
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
