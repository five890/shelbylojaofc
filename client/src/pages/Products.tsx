import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  promotionalPrice: number;
  rating: number;
  image: string;
  category: string;
  stock: number;
}

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Produto Premium 1', price: 299.90, promotionalPrice: 199.90, rating: 4.5, image: 'https://via.placeholder.com/250x250?text=Produto+1', category: 'Eletrônicos', stock: 10 },
  { id: 2, name: 'Produto Premium 2', price: 399.90, promotionalPrice: 279.90, rating: 5, image: 'https://via.placeholder.com/250x250?text=Produto+2', category: 'Moda', stock: 15 },
  { id: 3, name: 'Produto Premium 3', price: 199.90, promotionalPrice: 149.90, rating: 4, image: 'https://via.placeholder.com/250x250?text=Produto+3', category: 'Casa', stock: 8 },
  { id: 4, name: 'Produto Premium 4', price: 499.90, promotionalPrice: 349.90, rating: 4.8, image: 'https://via.placeholder.com/250x250?text=Produto+4', category: 'Eletrônicos', stock: 12 },
  { id: 5, name: 'Produto Premium 5', price: 599.90, promotionalPrice: 449.90, rating: 4.7, image: 'https://via.placeholder.com/250x250?text=Produto+5', category: 'Moda', stock: 20 },
  { id: 6, name: 'Produto Premium 6', price: 349.90, promotionalPrice: 249.90, rating: 4.3, image: 'https://via.placeholder.com/250x250?text=Produto+6', category: 'Casa', stock: 5 },
  { id: 7, name: 'Produto Premium 7', price: 249.90, promotionalPrice: 179.90, rating: 4.6, image: 'https://via.placeholder.com/250x250?text=Produto+7', category: 'Eletrônicos', stock: 18 },
  { id: 8, name: 'Produto Premium 8', price: 449.90, promotionalPrice: 329.90, rating: 4.4, image: 'https://via.placeholder.com/250x250?text=Produto+8', category: 'Moda', stock: 7 },
];

export default function Products() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('relevancia');
  const [wishlist, setWishlist] = useState<number[]>([]);

  const categories = ['Todos', 'Eletrônicos', 'Moda', 'Casa'];

  const filteredProducts = useMemo(() => {
    let filtered = MOCK_PRODUCTS;

    // Filtrar por busca
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoria
    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Ordenar
    switch (sortBy) {
      case 'menor-preco':
        filtered.sort((a, b) => a.promotionalPrice - b.promotionalPrice);
        break;
      case 'maior-preco':
        filtered.sort((a, b) => b.promotionalPrice - a.promotionalPrice);
        break;
      case 'melhor-avaliacao':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  const toggleWishlist = (id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product) => {
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-black border-b border-gray-800 sticky top-0 z-40">
        <div className="container py-4">
          <h1 className="text-3xl font-bold mb-4">Todos os Produtos</h1>
          
          {/* Busca */}
          <div className="relative mb-4">
            <Input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-900 border-gray-700 text-white placeholder-gray-500 w-full"
            />
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filtros */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              {/* Categorias */}
              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Categorias</h3>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === cat
                          ? 'bg-white text-black font-bold'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ordenação */}
              <div>
                <h3 className="text-lg font-bold mb-4">Ordenar por</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2"
                >
                  <option value="relevancia">Relevância</option>
                  <option value="menor-preco">Menor Preço</option>
                  <option value="maior-preco">Maior Preço</option>
                  <option value="melhor-avaliacao">Melhor Avaliação</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid de Produtos */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">Nenhum produto encontrado</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-white transition-all hover:shadow-lg hover:shadow-white/20"
                  >
                    {/* Imagem */}
                    <div className="relative h-48 bg-gray-800 overflow-hidden group cursor-pointer">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onClick={() => navigate(`/product/${product.id}`)}
                      />
                      
                      {/* Botão Favoritar */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-3 right-3 bg-black/50 hover:bg-black p-2 rounded-full transition-all"
                      >
                        <Heart
                          size={20}
                          className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-white'}
                        />
                      </button>

                      {/* Badge de Desconto */}
                      {product.promotionalPrice < product.price && (
                        <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {Math.round(((product.price - product.promotionalPrice) / product.price) * 100)}% OFF
                        </div>
                      )}
                    </div>

                    {/* Informações */}
                    <div className="p-4">
                      <h3 className="text-lg font-bold mb-2 line-clamp-2">{product.name}</h3>
                      
                      {/* Avaliação */}
                      <div className="flex items-center mb-3">
                        <span className="text-yellow-400">★★★★★</span>
                        <span className="text-gray-400 text-sm ml-2">({product.rating})</span>
                      </div>

                      {/* Preços */}
                      <div className="mb-4">
                        <div className="text-2xl font-bold text-white">
                          R$ {product.promotionalPrice.toFixed(2)}
                        </div>
                        {product.promotionalPrice < product.price && (
                          <div className="text-gray-400 line-through text-sm">
                            R$ {product.price.toFixed(2)}
                          </div>
                        )}
                      </div>

                      {/* Stock */}
                      <div className="text-sm text-gray-400 mb-4">
                        {product.stock > 0 ? `${product.stock} em estoque` : 'Fora de estoque'}
                      </div>

                      {/* Botões */}
                      <div className="space-y-2">
                        <Button
                          onClick={() => handleAddToCart(product)}
                          className="w-full bg-white text-black font-bold hover:bg-gray-200"
                          disabled={product.stock === 0}
                        >
                          Adicionar ao Carrinho
                        </Button>
                        <Button
                          onClick={() => navigate(`/product/${product.id}`)}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
