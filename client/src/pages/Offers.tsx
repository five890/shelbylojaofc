import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface Offer {
  id: number;
  name: string;
  price: number;
  promotionalPrice: number;
  discount: number;
  image: string;
  category: string;
}

const MOCK_OFFERS: Offer[] = [
  { id: 1, name: 'Produto Premium 1', price: 299.90, promotionalPrice: 199.90, discount: 33, image: 'https://via.placeholder.com/250x250?text=Oferta+1', category: 'Eletrônicos' },
  { id: 2, name: 'Produto Premium 2', price: 399.90, promotionalPrice: 279.90, discount: 30, image: 'https://via.placeholder.com/250x250?text=Oferta+2', category: 'Moda' },
  { id: 3, name: 'Produto Premium 3', price: 199.90, promotionalPrice: 149.90, discount: 25, image: 'https://via.placeholder.com/250x250?text=Oferta+3', category: 'Casa' },
  { id: 4, name: 'Produto Premium 4', price: 499.90, promotionalPrice: 349.90, discount: 30, image: 'https://via.placeholder.com/250x250?text=Oferta+4', category: 'Eletrônicos' },
];

export default function Offers() {
  const [, navigate] = useLocation();
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 sticky top-0 z-40">
        <div className="container py-4">
          <h1 className="text-3xl font-bold">🔥 Ofertas Imperdíveis</h1>
          <p className="text-gray-400 mt-2">Aproveite os melhores descontos da Shelbys Store</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_OFFERS.map(offer => (
            <div
              key={offer.id}
              className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-white transition-all hover:shadow-lg hover:shadow-white/20"
            >
              {/* Imagem */}
              <div className="relative h-48 bg-gray-800 overflow-hidden group cursor-pointer">
                <img
                  src={offer.image}
                  alt={offer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onClick={() => navigate(`/product/${offer.id}`)}
                />
                
                {/* Badge de Desconto */}
                <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {offer.discount}% OFF
                </div>

                {/* Botão Favoritar */}
                <button
                  onClick={() => toggleWishlist(offer.id)}
                  className="absolute top-3 right-3 bg-black/50 hover:bg-black p-2 rounded-full transition-all"
                >
                  <Heart
                    size={20}
                    className={wishlist.includes(offer.id) ? 'fill-red-500 text-red-500' : 'text-white'}
                  />
                </button>
              </div>

              {/* Informações */}
              <div className="p-4">
                <h3 className="text-lg font-bold mb-2 line-clamp-2">{offer.name}</h3>
                
                {/* Preços */}
                <div className="mb-4">
                  <div className="text-2xl font-bold text-white">
                    R$ {offer.promotionalPrice.toFixed(2)}
                  </div>
                  <div className="text-gray-400 line-through text-sm">
                    R$ {offer.price.toFixed(2)}
                  </div>
                </div>

                {/* Botões */}
                <div className="space-y-2">
                  <Button
                    onClick={() => navigate('/cart')}
                    className="w-full bg-white text-black font-bold hover:bg-gray-200"
                  >
                    Adicionar ao Carrinho
                  </Button>
                  <Button
                    onClick={() => navigate(`/product/${offer.id}`)}
                    variant="outline"
                    className="w-full border-white text-white hover:bg-white hover:text-black"
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
