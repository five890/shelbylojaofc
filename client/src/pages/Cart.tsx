'use client';

import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Cart() {
  const [, setLocation] = useLocation();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Produto Premium 1",
      price: 199.90,
      quantity: 1,
      image: "https://via.placeholder.com/100x100?text=Produto+1",
    },
    {
      id: 2,
      name: "Produto Premium 2",
      price: 279.90,
      quantity: 2,
      image: "https://via.placeholder.com/100x100?text=Produto+2",
    },
  ]);

  const [formData, setFormData] = useState({
    fullName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      setLocation('/');
      return;
    }
    setCurrentUser(JSON.parse(user));
  }, [setLocation]);

  if (!currentUser) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Redirecionando...</div>;
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => {
    // Validate form
    if (!formData.fullName || !formData.email || !formData.street || !formData.number || !formData.city || !formData.state || !formData.zipCode) {
      alert("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    // Store cart and form data in localStorage
    localStorage.setItem("checkoutData", JSON.stringify({
      cartItems,
      formData,
      subtotal,
      shipping,
      total,
    }));

    // Redirect to payment
    setLocation('/checkout/payment');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => setLocation('/')}
            className="text-foreground hover:text-muted-foreground transition"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold">Meu Carrinho</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Seu carrinho está vazio</p>
            <Button
              onClick={() => setLocation('/products')}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Continuar Comprando
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-border p-6 flex gap-4 hover:bg-muted/20 transition last:border-b-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{item.name}</h3>
                      <p className="text-muted-foreground mb-4">R$ {item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 bg-muted hover:bg-muted/80 rounded transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 bg-muted hover:bg-muted/80 rounded transition"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground mb-4">R$ {(item.price * item.quantity).toFixed(2)}</p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 bg-destructive/20 text-destructive hover:bg-destructive/30 rounded transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary & Form */}
            <div>
              {/* Summary */}
              <div className="bg-card border border-border rounded-lg p-6 mb-6">
                <h3 className="font-bold text-foreground mb-4">Resumo do Pedido</h3>
                <div className="space-y-3 mb-4 pb-4 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Frete</span>
                    <span className={shipping === 0 ? "text-green-400" : "text-foreground"}>
                      {shipping === 0 ? "Grátis" : `R$ ${shipping.toFixed(2)}`}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-lg mb-6">
                  <span>Total</span>
                  <span className="text-accent">R$ {total.toFixed(2)}</span>
                </div>
                <Button
                  onClick={() => setShowForm(!showForm)}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {showForm ? "Ocultar Formulário" : "Prosseguir para Checkout"}
                </Button>
              </div>

              {/* Checkout Form */}
              {showForm && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-bold text-foreground mb-4">Endereço de Entrega</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Nome *"
                        value={formData.fullName}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="email"
                        placeholder="Email *"
                        value={formData.email}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="phone"
                        placeholder="Telefone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="street"
                        placeholder="Rua *"
                        value={formData.street}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="number"
                        placeholder="Número *"
                        value={formData.number}
                        onChange={handleFormChange}
                        className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="complement"
                        placeholder="Complemento"
                        value={formData.complement}
                        onChange={handleFormChange}
                        className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="neighborhood"
                        placeholder="Bairro"
                        value={formData.neighborhood}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="city"
                        placeholder="Cidade *"
                        value={formData.city}
                        onChange={handleFormChange}
                        className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="state"
                        placeholder="Estado *"
                        value={formData.state}
                        onChange={handleFormChange}
                        className="px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="CEP *"
                        value={formData.zipCode}
                        onChange={handleFormChange}
                        className="col-span-2 px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <Button
                      onClick={handleCheckout}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Ir para Pagamento
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
