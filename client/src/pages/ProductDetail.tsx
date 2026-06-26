import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  promotionalPrice: number;
  rating: number;
  images: string[];
  category: string;
  stock: number;
  description: string;
}

const MOCK_PRODUCTS: { [key: number]: Product } = {
  1: {
    id: 1,
    name: 'Produto Premium 1',
    price: 299.90,
    promotionalPrice: 199.90,
    rating: 4.5,
    images: [
      'https://via.placeholder.com/500x500?text=Produto+1+Img+1',
      'https://via.placeholder.com/500x500?text=Produto+1+Img+2',
      'https://via.placeholder.com/500x500?text=Produto+1+Img+3',
    ],
    category: 'Eletrônicos',
    stock: 10,
    description: 'Produto de alta qualidade com excelentes características. Perfeito para suas necessidades.',
  },
  2: {
    id: 2,
    name: 'Produto Premium 2',
    price: 399.90,
    promotionalPrice: 279.90,
    rating: 5,
    images: [
      'https://via.placeholder.com/500x500?text=Produto+2+Img+1',
      'https://via.placeholder.com/500x500?text=Produto+2+Img+2',
    ],
    category: 'Moda',
    stock: 15,
    description: 'Produto premium com acabamento perfeito. Recomendado pelos clientes.',
  },
};

export default function ProductDetail() {
  const [, navigate] = useLocation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  // Pega o ID do produto da URL
  const productId = parseInt(window.location.pathname.split('/').pop() || '1');
  const product = MOCK_PRODUCTS[productId] || MOCK_PRODUCTS[1];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToCart = () => {
    navigate('/cart');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Confira este produto: ${product.name}`,
        url: window.location.href,
      });
    } else {
      alert('Link copiado para a área de transferência!');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 sticky top-0 z-40">
        <div className="container py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/products')}
            className="text-white hover:text-gray-300"
          >
            ← Voltar
          </button>
          <h1 className="text-2xl font-bold">{product.name}</h1>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galeria de Imagens */}
          <div>
            <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-4 h-96">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* Botões de Navegação */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full transition-all"
                  >
                    <ChevronLeft size={24} className="text-white" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full transition-all"
                  >
                    <ChevronRight size={24} className="text-white" />
                  </button>
                </>
              )}

              {/* Indicadores */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentImageIndex ? 'bg-white w-6' : 'bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex
                      ? 'border-white'
                      : 'border-gray-700 hover:border-gray-500'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Informações do Produto */}
          <div>
            {/* Avaliação */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-400 text-lg">★★★★★</span>
              <span className="text-gray-400">({product.rating})</span>
              <span className="text-gray-400 ml-4">{product.stock} em estoque</span>
            </div>

            {/* Preços */}
            <div className="mb-6">
              <div className="text-4xl font-bold text-white mb-2">
                R$ {product.promotionalPrice.toFixed(2)}
              </div>
              {product.promotionalPrice < product.price && (
                <div className="text-gray-400 line-through text-lg">
                  R$ {product.price.toFixed(2)}
                </div>
              )}
              {product.promotionalPrice < product.price && (
                <div className="text-red-500 font-bold mt-2">
                  {Math.round(
                    ((product.price - product.promotionalPrice) / product.price) * 100
                  )}% de desconto
                </div>
              )}
            </div>

            {/* Descrição */}
            <div className="mb-6">
              <h3 className="text-lg font-bold mb-2">Descrição</h3>
              <p className="text-gray-300">{product.description}</p>
            </div>

            {/* Quantidade */}
            <div className="mb-6">
              <h3 className="text-lg font-bold mb-2">Quantidade</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg"
                >
                  −
                </button>
                <span className="text-xl font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="space-y-3 mb-6">
              <Button
                onClick={handleAddToCart}
                className="w-full bg-white text-black font-bold py-3 hover:bg-gray-200"
                disabled={product.stock === 0}
              >
                Adicionar ao Carrinho
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition-all"
                >
                  <Heart
                    size={20}
                    className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
                  />
                  <span>{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition-all"
                >
                  <Share2 size={20} />
                  <span>Compartilhar</span>
                </button>
              </div>
            </div>

            {/* Informações Adicionais */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-lg font-bold mb-4">Informações</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Categoria:</span>
                  <span className="font-bold">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>Disponibilidade:</span>
                  <span className="font-bold text-green-400">
                    {product.stock > 0 ? 'Em estoque' : 'Fora de estoque'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Avaliações */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Avaliações dos Clientes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((review) => (
              <div key={review} className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-yellow-400 mb-1">★★★★★</div>
                    <p className="font-bold">Cliente {review}</p>
                  </div>
                  <span className="text-gray-400 text-sm">Há 2 dias</span>
                </div>
                <p className="text-gray-300">
                  Produto excelente! Chegou rápido e bem embalado. Recomendo!
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
