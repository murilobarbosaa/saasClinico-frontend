import React, { useState } from "react";
import { Link } from "react-router-dom";

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email });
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
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-text-primary mb-2">Recuperar senha</h1>
          <p className="text-text-secondary">
            Entre com seu <strong className="text-text-primary">Email</strong> e as instruções serão enviadas!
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

            <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-lg font-semibold transition-colors shadow-sm">
              Enviar
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link to="/auth/login" className="text-sm text-primary hover:underline font-medium">
            Voltar para o login
          </Link>
        </div>
      </div>
    </div>
  );
};
