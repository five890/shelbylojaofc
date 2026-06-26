import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: 'Como faço para fazer um pedido?',
    answer: 'Acesse nosso catálogo, selecione os produtos desejados, adicione ao carrinho e siga o processo de checkout. Você precisará fazer login ou criar uma conta para finalizar a compra.',
  },
  {
    id: 2,
    question: 'Quais são as formas de pagamento?',
    answer: 'Atualmente aceitamos pagamento via PIX. Após selecionar seus produtos, você receberá a chave PIX para transferência e poderá fazer upload do comprovante de pagamento.',
  },
  {
    id: 3,
    question: 'Qual é o prazo de entrega?',
    answer: 'O prazo de entrega varia de 5 a 15 dias úteis, dependendo da sua localização e da disponibilidade do produto. Você receberá atualizações sobre seu pedido em "Meus Pedidos".',
  },
  {
    id: 4,
    question: 'Posso devolver um produto?',
    answer: 'Sim! Você tem 30 dias após o recebimento para devolver o produto em perfeito estado. Entre em contato conosco através da página de contato para solicitar a devolução.',
  },
  {
    id: 5,
    question: 'Como rastrear meu pedido?',
    answer: 'Você pode acompanhar seu pedido acessando "Meus Pedidos" na sua conta. Lá você verá o status atual, data de envio e previsão de entrega.',
  },
  {
    id: 6,
    question: 'O que fazer se meu comprovante foi recusado?',
    answer: 'Se seu comprovante foi recusado, você receberá uma notificação explicando o motivo. Você pode enviar um novo comprovante ou entrar em contato conosco para resolver o problema.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800">
        <div className="container py-12">
          <h1 className="text-4xl font-bold mb-4">Perguntas Frequentes</h1>
          <p className="text-gray-300 text-lg">Encontre respostas para as dúvidas mais comuns sobre a Shelbys Store</p>
        </div>
      </div>

      {/* FAQ Items */}
      <div className="container py-12">
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQ_ITEMS.map(item => (
            <div
              key={item.id}
              className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden hover:border-white transition-all"
            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-800 transition-all"
              >
                <h3 className="text-lg font-bold text-left">{item.question}</h3>
                <ChevronDown
                  size={24}
                  className={`transition-transform ${openId === item.id ? 'rotate-180' : ''}`}
                />
              </button>

              {openId === item.id && (
                <div className="px-6 py-4 bg-gray-800 border-t border-gray-700">
                  <p className="text-gray-300">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Ainda tem dúvidas?</h2>
          <p className="text-gray-300 mb-6">Entre em contato conosco através da página de contato</p>
          <a
            href="/contact"
            className="inline-block bg-white text-black font-bold px-8 py-3 rounded-lg hover:bg-gray-200 transition-all"
          >
            Ir para Contato
          </a>
        </div>
      </div>
    </div>
  );
}
