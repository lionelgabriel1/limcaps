import React, { useState, useEffect, useMemo } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';
import { ShoppingCart, Truck, AlertCircle } from 'lucide-react';

const getNextThreeDays = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 3; i++) {
    const nextDay = new Date(today);
    nextDay.setDate(today.getDate() + i);
    dates.push({
      value: nextDay.toISOString().split('T')[0],
      label: nextDay.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }),
    });
  }
  return dates;
};

export function OrderModal({ isOpen, onClose, onSuccess, selectedProduct, products }) {
  const [formData, setFormData] = useState({
    productId: '',
    fullName: '',
    whatsapp: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    deliveryDate: ''
  });
  
  const deliveryDates = useMemo(() => getNextThreeDays(), [isOpen]);

  useEffect(() => {
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        productId: selectedProduct.id.toString(),
        deliveryDate: deliveryDates[0]?.value || ''
      }));
    }
    if (!isOpen) {
        setFormData({
            productId: '',
            fullName: '',
            whatsapp: '',
            cep: '',
            street: '',
            number: '',
            complement: '',
            neighborhood: '',
            city: '',
            deliveryDate: ''
        });
        setErrors({});
    }
  }, [selectedProduct, isOpen, deliveryDates]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Nome completo é obrigatório';
    if (!formData.whatsapp.trim() || formData.whatsapp.replace(/\D/g, '').length < 10) newErrors.whatsapp = 'WhatsApp inválido';
    if (!formData.cep.trim() || formData.cep.replace(/\D/g, '').length !== 8) newErrors.cep = 'CEP inválido';
    if (!formData.street.trim()) newErrors.street = 'Rua é obrigatória';
    if (!formData.number.trim()) newErrors.number = 'Número é obrigatório';
    if (!formData.neighborhood.trim()) newErrors.neighborhood = 'Bairro é obrigatório';
    if (!formData.city.trim()) newErrors.city = 'Cidade é obrigatória';
    if (!formData.productId) newErrors.productId = 'Selecione um produto';
    if (!formData.deliveryDate) newErrors.deliveryDate = 'Selecione uma data de entrega';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const formatWhatsApp = (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length > 11) return formData.whatsapp;
    let formatted = numbers.replace(/(\d{2})/, '($1) ');
    if (numbers.length > 6) {
        if (numbers.length === 11) {
            formatted = formatted.replace(/(\d{5})/, '$1-');
        } else {
            formatted = formatted.replace(/(\d{4})/, '$1-');
        }
    }
    return formatted;
  };

  const formatCEP = (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length > 8) return formData.cep;
    return numbers.replace(/(\d{5})(\d{3})/, '$1-$2');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Erro no formulário",
        description: "Por favor, corrija os campos destacados.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedProductData = products.find(p => p.id === parseInt(formData.productId));
      if (!selectedProductData) {
        throw new Error("Produto não encontrado.");
      }
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const newOrder = {
        id: Date.now(),
        ...formData,
        product: selectedProductData,
        status: 'novo',
        createdAt: new Date().toISOString(),
        paymentMethod: 'cash_on_delivery',
        isSuspicious: false
      };

      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      onSuccess(newOrder);

    } catch (error) {
      toast({
        title: "Erro ao processar pedido",
        description: error.message || "Tente novamente em alguns instantes.",
        variant: "destructive"
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  const selectedProductData = products ? products.find(p => p.id === parseInt(formData.productId)) : null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <ShoppingCart className="h-6 w-6 text-blue-600" />
            Finalizar Pedido
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product">Produto Selecionado</Label>
            <Select 
              value={formData.productId} 
              onValueChange={(value) => handleInputChange('productId', value)}
            >
              <SelectTrigger className={errors.productId ? 'border-red-500' : ''}>
                <SelectValue placeholder="Selecione o produto" />
              </SelectTrigger>
              <SelectContent>
                {products && products.map((product) => (
                  <SelectItem key={product.id} value={product.id.toString()}>
                    <div className="flex flex-col">
                      <span className="font-medium">{product.name}</span>
                      <span className="text-sm text-gray-500">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.productId && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />
                {errors.productId}
              </p>
            )}
          </div>

          {selectedProductData && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-blue-50 p-4 rounded-lg border border-blue-200"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedProductData.name}</h3>
                  <p className="text-sm text-gray-600">{selectedProductData.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">
                    R$ {selectedProductData.price.toFixed(2).replace('.', ',')}
                  </p>
                  {selectedProductData.popular && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      MAIS POPULAR
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
          
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 border-b pb-2">Dados Pessoais</h3>
            <div className="space-y-2">
              <Label htmlFor="fullName">Nome Completo *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder="Seu nome completo"
                className={errors.fullName ? 'border-red-500' : ''}
              />
              {errors.fullName && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.fullName}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp com DDD *</Label>
              <Input
                id="whatsapp"
                value={formData.whatsapp}
                onChange={(e) => handleInputChange('whatsapp', formatWhatsApp(e.target.value))}
                placeholder="(11) 99999-9999"
                className={errors.whatsapp ? 'border-red-500' : ''}
              />
              {errors.whatsapp && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.whatsapp}</p>}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 border-b pb-2">Endereço de Entrega</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cep">CEP *</Label>
                <Input
                  id="cep"
                  value={formData.cep}
                  onChange={(e) => handleInputChange('cep', formatCEP(e.target.value))}
                  placeholder="00000-000"
                  className={errors.cep ? 'border-red-500' : ''}
                />
                {errors.cep && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.cep}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="number">Número *</Label>
                <Input
                  id="number"
                  value={formData.number}
                  onChange={(e) => handleInputChange('number', e.target.value)}
                  placeholder="123"
                  className={errors.number ? 'border-red-500' : ''}
                />
                {errors.number && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.number}</p>}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="street">Rua *</Label>
              <Input
                id="street"
                value={formData.street}
                onChange={(e) => handleInputChange('street', e.target.value)}
                placeholder="Nome da rua"
                className={errors.street ? 'border-red-500' : ''}
              />
              {errors.street && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.street}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="complement">Complemento</Label>
              <Input
                id="complement"
                value={formData.complement}
                onChange={(e) => handleInputChange('complement', e.target.value)}
                placeholder="Apto, bloco, etc. (opcional)"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="neighborhood">Bairro *</Label>
              <Input
                id="neighborhood"
                value={formData.neighborhood}
                onChange={(e) => handleInputChange('neighborhood', e.target.value)}
                placeholder="Nome do bairro"
                className={errors.neighborhood ? 'border-red-500' : ''}
              />
              {errors.neighborhood && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.neighborhood}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">Cidade *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="Nome da cidade"
                className={errors.city ? 'border-red-500' : ''}
              />
              {errors.city && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.city}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="deliveryDate">Escolha a data de entrega *</Label>
                <Select
                  value={formData.deliveryDate}
                  onValueChange={(value) => handleInputChange('deliveryDate', value)}
                >
                  <SelectTrigger className={errors.deliveryDate ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Selecione a data" />
                  </SelectTrigger>
                  <SelectContent>
                    {deliveryDates.map(date => (
                      <SelectItem key={date.value} value={date.value}>
                        {date.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.deliveryDate && <p className="text-sm text-red-500 flex items-center gap-1"><AlertCircle className="h-4 w-4" />{errors.deliveryDate}</p>}
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="spinner-white"></div>
                Finalizando...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Truck className="h-5 w-5" />
                Finalizar e Pagar na Entrega
              </div>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
