import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-20 md:pt-28">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="text-4xl md:text-5xl font-heading font-bold text-primary">
            SaaSClínico
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-primary mb-2">Entre com sua conta</h1>
          <p className="text-text-secondary">
            ou{" "}
            <Link to="/register" className="text-primary hover:underline font-medium">
              cadastre-se para utilizar 7 dias gratuitos
            </Link>
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                Email
              </label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@exemplo.com" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary placeholder:text-gray-400" required />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
                Senha
              </label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-text-primary" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer" />
                <span className="text-sm text-text-secondary">Lembrar-me</span>
              </label>
              <Link to="/auth/forgot-password" className="text-sm text-primary hover:underline font-medium">
                Esqueceu sua senha?
              </Link>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-lg font-semibold transition-colors shadow-sm">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
