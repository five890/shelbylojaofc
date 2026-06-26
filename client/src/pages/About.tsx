import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { CheckCircle } from 'lucide-react';

export default function About() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800">
        <div className="container py-12">
          <h1 className="text-4xl font-bold mb-4">Sobre a Shelbys Store</h1>
          <p className="text-gray-300 text-lg">Conheça nossa história e missão</p>
        </div>
      </div>

      {/* Missão */}
      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Nossa Missão</h2>
            <p className="text-gray-300 text-lg mb-4">
              Na Shelbys Store, acreditamos que qualidade e preço justo devem caminhar juntos. 
              Nossa missão é fornecer produtos premium com os melhores preços do mercado, 
              garantindo a satisfação e confiança de nossos clientes.
            </p>
            <p className="text-gray-300 text-lg">
              Desde nossa fundação, trabalhamos para oferecer uma experiência de compra 
              segura, rápida e agradável, com atendimento de excelência em todos os momentos.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle size={24} className="text-white flex-shrink-0" />
                <span className="text-lg">Produtos de Alta Qualidade</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={24} className="text-white flex-shrink-0" />
                <span className="text-lg">Preços Competitivos</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={24} className="text-white flex-shrink-0" />
                <span className="text-lg">Entrega Rápida e Segura</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={24} className="text-white flex-shrink-0" />
                <span className="text-lg">Atendimento 24/7</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={24} className="text-white flex-shrink-0" />
                <span className="text-lg">Garantia de Satisfação</span>
              </div>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-xl font-bold mb-3">Qualidade</h3>
              <p className="text-gray-300">
                Todos os nossos produtos passam por rigoroso controle de qualidade 
                para garantir a satisfação de nossos clientes.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-xl font-bold mb-3">Confiança</h3>
              <p className="text-gray-300">
                Transparência e honestidade são a base de nosso relacionamento 
                com cada cliente.
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-xl font-bold mb-3">Inovação</h3>
              <p className="text-gray-300">
                Estamos sempre buscando novas formas de melhorar nossa plataforma 
                e experiência do cliente.
              </p>
            </div>
          </div>
        </div>

        {/* Números */}
        <div className="bg-gray-900 rounded-lg p-12 border border-gray-800 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Nossos Números</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">10K+</div>
              <p className="text-gray-300">Clientes Satisfeitos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <p className="text-gray-300">Produtos Vendidos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">100+</div>
              <p className="text-gray-300">Categorias</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <p className="text-gray-300">Atendimento</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para começar?</h2>
          <Button
            onClick={() => navigate('/products')}
            className="bg-white text-black font-bold px-8 py-3 hover:bg-gray-200"
          >
            Explorar Produtos
          </Button>
        </div>
      </div>
    </div>
  );
}
