import { useState, useEffect } from 'react';
import { Heart, ShoppingCart, LogOut } from 'lucide-react';
import { useLocation } from 'wouter';

interface Product {
  id: number;
  name: string;
  price: number;
  promotionalPrice: number;
  stock: number;
  category: string;
  images: string[];
}

interface User {
  email: string;
  name: string;
}

export default function Home() {
  const [, navigate] = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
  });

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load products from localStorage
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts);
        const featured = localStorage.getItem('featuredProducts');
        const featuredIds = featured ? JSON.parse(featured) : [1, 2, 3, 4];
        const filteredProducts = parsed.filter((p: Product) => featuredIds.includes(p.id)).slice(0, 4);
        setProducts(filteredProducts.length > 0 ? filteredProducts : parsed.slice(0, 4));
      } catch (e) {
        console.error('Erro ao carregar produtos:', e);
        setProducts(getDefaultProducts());
      }
    } else {
      setProducts(getDefaultProducts());
    }
  }, []);

  const getDefaultProducts = () => [
    { id: 1, name: 'Produto Premium 1', price: 299.90, promotionalPrice: 199.90, stock: 45, category: 'Eletrônicos', images: ['https://via.placeholder.com/250x250?text=Produto+1'] },
    { id: 2, name: 'Produto Premium 2', price: 399.90, promotionalPrice: 279.90, stock: 32, category: 'Moda', images: ['https://via.placeholder.com/250x250?text=Produto+2'] },
    { id: 3, name: 'Produto Premium 3', price: 199.90, promotionalPrice: 149.90, stock: 78, category: 'Casa', images: ['https://via.placeholder.com/250x250?text=Produto+3'] },
    { id: 4, name: 'Produto Premium 4', price: 499.90, promotionalPrice: 349.90, stock: 12, category: 'Eletrônicos', images: ['https://via.placeholder.com/250x250?text=Produto+4'] },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    // Get all users from localStorage
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = allUsers.find((u: any) => u.email === formData.email && u.password === formData.password);

    if (foundUser) {
      const userData = { email: foundUser.email, name: foundUser.name };
      localStorage.setItem('currentUser', JSON.stringify(userData));
      setUser(userData);
      setShowAuthModal(false);
      setFormData({ email: '', password: '', confirmPassword: '', name: '' });
      alert('Login realizado com sucesso!');
    } else {
      alert('Email ou senha incorretos');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password || !formData.confirmPassword || !formData.name) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }

    // Get all users from localStorage
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (allUsers.find((u: any) => u.email === formData.email)) {
      alert('Este email já está cadastrado');
      return;
    }

    // Add new user
    const newUser = {
      email: formData.email,
      password: formData.password,
      name: formData.name,
    };

    allUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(allUsers));

    // Auto-login
    const userData = { email: newUser.email, name: newUser.name };
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setUser(userData);
    setShowAuthModal(false);
    setFormData({ email: '', password: '', confirmPassword: '', name: '' });
    alert('Cadastro realizado com sucesso!');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    alert('Logout realizado com sucesso!');
  };

  const handleAddToCart = (product: Product) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    navigate('/cart');
  };

  const calculateDiscount = (price: number, promotionalPrice: number) => {
    return Math.round(((price - promotionalPrice) / price) * 100);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-foreground">Shelbys Store ✓</h1>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground">Olá, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-medium"
              >
                Entrar / Cadastrar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-accent/20 to-accent/10 py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Bem-vindo à Shelbys Store ✓</h2>
          <p className="text-lg text-muted-foreground mb-8">Descubra os melhores produtos com qualidade premium e preços incríveis. Compre com confiança e segurança.</p>
          <button
            onClick={() => navigate('/products')}
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-medium"
          >
            Explorar Produtos
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-8">Produtos em Destaque</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition group">
              <div className="relative overflow-hidden h-48 bg-muted">
                <img
                  src={product.images?.[0] || 'https://via.placeholder.com/250x250'}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <button
                  onClick={() => {}}
                  className="absolute top-3 right-3 p-2 bg-background/80 rounded-full hover:bg-background transition"
                >
                  <Heart className="w-5 h-5 text-accent" />
                </button>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-foreground mb-2">{product.name}</h4>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                  <span className="text-xs text-muted-foreground ml-2">(42)</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm line-through text-muted-foreground">R$ {product.price.toFixed(2)}</span>
                  <span className="text-lg font-bold text-accent">R$ {product.promotionalPrice.toFixed(2)}</span>
                  <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">-{calculateDiscount(product.price, product.promotionalPrice)}%</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">Estoque: {product.stock}</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-medium flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card border-t border-border py-16 text-center">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold mb-4">Pronto para começar?</h3>
          <p className="text-muted-foreground mb-8">Faça seu cadastro ou faça login para aproveitar todas as vantagens da Shelbys Store.</p>
          {!user && (
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-medium"
            >
              Entrar / Cadastrar
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">Shelbys Store</h4>
              <p className="text-sm text-muted-foreground">Qualidade premium com os melhores preços.</p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate('/products')} className="hover:text-accent transition">Produtos</button></li>
                <li><button onClick={() => navigate('/offers')} className="hover:text-accent transition">Ofertas</button></li>
                <li><button onClick={() => navigate('/about')} className="hover:text-accent transition">Sobre</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-4">Políticas</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate('/privacy')} className="hover:text-accent transition">Privacidade</button></li>
                <li><button onClick={() => navigate('/terms')} className="hover:text-accent transition">Termos</button></li>
                <li><button onClick={() => navigate('/faq')} className="hover:text-accent transition">FAQ</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 Shelbys Store. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-foreground">
                {isLogin ? 'Faça Login' : 'Cadastre-se'}
              </h3>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-muted-foreground hover:text-foreground transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Nome</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Seu nome"
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Senha</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Sua senha"
                  className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Confirmar Senha</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirme sua senha"
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition font-medium"
              >
                {isLogin ? 'Entrar' : 'Criar Conta'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">
                {isLogin ? 'Não tem conta?' : 'Já tem conta?'}
              </p>
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setFormData({ email: '', password: '', confirmPassword: '', name: '' });
                }}
                className="text-accent hover:text-accent/80 transition font-medium"
              >
                {isLogin ? 'Cadastre-se' : 'Faça login'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
