import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';


export default function Home() {
  const [, navigate] = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleAuthClick = () => {
    setShowAuthModal(true);
    setIsLogin(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Login
      if (formData.email && formData.password) {
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          name: formData.email.split('@')[0],
        }));
        setShowAuthModal(false);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      }
    } else {
      // Cadastro
      if (formData.name && formData.email && formData.password === formData.confirmPassword) {
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          name: formData.name,
        }));
        setShowAuthModal(false);
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Bem-vindo à <span className="text-white">Shelbys Store</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Descubra os melhores produtos com qualidade premium e preços incríveis.
            Compre com confiança e segurança.
          </p>
          <Button
            onClick={() => navigate('/products')}
            className="bg-white text-black font-bold px-8 py-3 hover:bg-gray-200 text-lg"
          >
            Explorar Produtos
          </Button>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-16 px-4">
        <div className="container">
          <h2 className="text-4xl font-bold mb-8">Produtos em Destaque</h2>
          <p className="text-gray-300 mb-8">Confira nossa seleção especial de produtos com os melhores preços.</p>
          <Button
            onClick={() => navigate('/products')}
            className="bg-white text-black font-bold px-8 py-3 hover:bg-gray-200"
          >
            Ver Todos os Produtos
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para começar?</h2>
          <p className="text-gray-300 mb-8">
            Faça seu cadastro ou faça login para aproveitar todas as vantagens da Shelbys Store.
          </p>
          <Button
            onClick={handleAuthClick}
            className="bg-white text-black font-bold px-8 py-3 hover:bg-gray-200 text-lg"
          >
            Entrar / Cadastrar
          </Button>
        </div>
      </section>

      {/* Modal de Autenticação */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-lg max-w-md w-full border border-gray-800">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-800">
              <h2 className="text-2xl font-bold">
                {isLogin ? 'Faça Login' : 'Crie sua Conta'}
              </h2>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo</label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Seu nome completo"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white"
                    required={!isLogin}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-gray-800 border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Senha</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="bg-gray-800 border-gray-700 text-white"
                  required
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">Confirmar Senha</label>
                  <Input
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white"
                    required={!isLogin}
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-white text-black font-bold py-2 hover:bg-gray-200"
              >
                {isLogin ? 'Entrar' : 'Criar Conta'}
              </Button>
            </form>

            {/* Toggle */}
            <div className="px-6 pb-6 text-center">
              <p className="text-gray-400">
                {isLogin ? 'Não tem conta? ' : 'Já tem conta? '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-white font-bold hover:underline"
                >
                  {isLogin ? 'Cadastre-se' : 'Faça login'}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
