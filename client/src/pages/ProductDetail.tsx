'use client';

import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  promotionalPrice: number;
  rating: number;
  images: string[];
  category: string;
  stock: number;
  description?: string;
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
  const [product, setProduct] = useState<Product | null>(null);

  // Pega o ID do produto da URL
  const productId = parseInt(window.location.pathname.split('/').pop() || '1');

  useEffect(() => {
    // Carregar produtos do localStorage
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);
        const foundProduct = parsedProducts.find((p: any) => p.id === productId);
        if (foundProduct) {
          const formattedProduct: Product = {
            id: foundProduct.id,
            name: foundProduct.name,
            price: foundProduct.price,
            promotionalPrice: foundProduct.promotionalPrice,
            rating: 5,
            images: foundProduct.images && foundProduct.images.length > 0 ? foundProduct.images : ['https://via.placeholder.com/500x500?text=Sem+Imagem'],
            category: foundProduct.category,
            stock: foundProduct.stock,
            description: `Produto de alta qualidade. Categoria: ${foundProduct.category}. Estoque disponível: ${foundProduct.stock} unidades.`,
          };
          setProduct(formattedProduct);
          return;
        }
      } catch (e) {
        console.error('Erro ao carregar produto:', e);
      }
    }

    // Se não encontrou no localStorage, usa mock
    setProduct(MOCK_PRODUCTS[productId] || MOCK_PRODUCTS[1]);
  }, [productId]);

  if (!product) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Carregando...</div>;
  }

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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Galeria de Imagens */}
          <div>
            <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-4 h-96">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full transition"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full transition"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Miniaturas */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                      idx === currentImageIndex ? 'border-blue-500' : 'border-gray-700'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Informações do Produto */}
          <div>
            <div className="mb-6">
              <p className="text-gray-400 text-sm mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-gray-400">({product.rating})</span>
              </div>

              {/* Preço */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-white">R$ {product.promotionalPrice.toFixed(2)}</span>
                  <span className="text-lg text-gray-500 line-through">R$ {product.price.toFixed(2)}</span>
                </div>
                <p className="text-green-400 text-sm">
                  Economize R$ {(product.price - product.promotionalPrice).toFixed(2)}
                </p>
              </div>

              {/* Estoque */}
              <div className="mb-6">
                <p className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {product.stock > 0 ? `${product.stock} em estoque` : 'Fora de estoque'}
                </p>
              </div>

              {/* Descrição */}
              {product.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-2">Descrição</h3>
                  <p className="text-gray-400">{product.description}</p>
                </div>
              )}

              {/* Quantidade */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Quantidade</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botões */}
              <div className="flex gap-4 mb-6">
                <Button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-white text-black hover:bg-gray-200 font-semibold py-6 text-lg"
                >
                  {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Fora de Estoque'}
                </Button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="px-6 bg-gray-800 hover:bg-gray-700 rounded transition"
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                </button>
                <button onClick={handleShare} className="px-6 bg-gray-800 hover:bg-gray-700 rounded transition">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
