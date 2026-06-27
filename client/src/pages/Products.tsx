'use client';

import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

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
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [categories, setCategories] = useState(['Todos', 'Eletrônicos', 'Moda', 'Casa', 'Esportes']);

  useEffect(() => {
    // Carregar produtos do localStorage
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);
        // Converter formato do admin para formato da página de produtos
        const formattedProducts = parsedProducts.map((p: any) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          promotionalPrice: p.promotionalPrice,
          rating: 5,
          image: p.images && p.images[0] ? p.images[0] : 'https://via.placeholder.com/250x250?text=Sem+Imagem',
          category: p.category,
          stock: p.stock
        }));
        setProducts(formattedProducts);
      } catch (e) {
        console.error('Erro ao carregar produtos:', e);
      }
    }
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = products;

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
  }, [searchTerm, selectedCategory, sortBy, products]);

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
            <div className="bg-gray-900 rounded-lg p-6 sticky top-20">
              <h3 className="text-lg font-bold mb-4">Filtros</h3>

              {/* Categorias */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-sm">Categorias</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={selectedCategory === cat}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Ordenação */}
              <div>
                <h4 className="font-semibold mb-3 text-sm">Ordenar por</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm"
                >
                  <option value="relevancia">Relevância</option>
                  <option value="menor-preco">Menor Preço</option>
                  <option value="maior-preco">Maior Preço</option>
                  <option value="melhor-avaliacao">Melhor Avaliação</option>
                </select>
              </div>
            </div>
          </div>

          {/* Produtos */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">Nenhum produto encontrado</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-gray-900 rounded-lg overflow-hidden hover:border-blue-500 border border-gray-800 transition group cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    {/* Imagem */}
                    <div className="relative overflow-hidden bg-gray-800 h-48">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        className="absolute top-3 right-3 bg-black/50 hover:bg-black p-2 rounded-full transition"
                      >
                        <Heart
                          className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
                        />
                      </button>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                      <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>★</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">({product.rating})</span>
                      </div>

                      {/* Preço */}
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-sm text-gray-500 line-through">R$ {product.price.toFixed(2)}</span>
                        <span className="text-lg font-bold text-white">R$ {product.promotionalPrice.toFixed(2)}</span>
                      </div>

                      {/* Estoque */}
                      <p className="text-xs text-gray-400 mb-4">Estoque: {product.stock}</p>

                      {/* Botão */}
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        className="w-full bg-white text-black hover:bg-gray-200 font-semibold"
                      >
                        Adicionar ao Carrinho
                      </Button>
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
