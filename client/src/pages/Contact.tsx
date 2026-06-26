import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Mensagem enviada:', formData);
    alert('Obrigado! Sua mensagem foi enviada com sucesso.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800">
        <div className="container py-12">
          <h1 className="text-4xl font-bold mb-4">Entre em Contato</h1>
          <p className="text-gray-300 text-lg">Estamos aqui para ajudar! Envie sua mensagem e entraremos em contato em breve.</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulário */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Nome Completo</label>
                <Input
                  type="text"
                  name="name"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-gray-900 border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-gray-900 border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Assunto</label>
                <Input
                  type="text"
                  name="subject"
                  placeholder="Assunto da mensagem"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="bg-gray-900 border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mensagem</label>
                <textarea
                  name="message"
                  placeholder="Sua mensagem aqui..."
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-white"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-white text-black font-bold py-3 hover:bg-gray-200"
              >
                Enviar Mensagem
              </Button>
            </form>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-8">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="flex items-start gap-4">
                <Mail size={24} className="text-white flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <p className="text-gray-300">contato@shelbysstore.com</p>
                  <p className="text-gray-400 text-sm mt-1">Respondemos em até 24 horas</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="flex items-start gap-4">
                <Phone size={24} className="text-white flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Telefone</h3>
                  <p className="text-gray-300">(11) 3000-0000</p>
                  <p className="text-gray-400 text-sm mt-1">Segunda a Sexta, 9h às 18h</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-white flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold mb-2">Endereço</h3>
                  <p className="text-gray-300">Rua Exemplo, 123</p>
                  <p className="text-gray-300">São Paulo, SP - Brasil</p>
                  <p className="text-gray-400 text-sm mt-1">CEP: 01000-000</p>
                </div>
              </div>
            </div>

            {/* Horário de Funcionamento */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-lg font-bold mb-4">Horário de Funcionamento</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Segunda a Sexta:</span>
                  <span className="font-bold">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado:</span>
                  <span className="font-bold">10:00 - 16:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="font-bold">Fechado</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
