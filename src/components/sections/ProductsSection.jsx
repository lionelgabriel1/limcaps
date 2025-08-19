import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Shield, Truck, Award, CheckCircle } from 'lucide-react';

export const ProductsSection = ({ products, onBuyClick }) => {
  return (
    <section id="produtos" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            ESCOLHA SEU KIT DE POTÊNCIA E RECEBA EM CASA
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecione o plano ideal para sua transformação e comece hoje mesmo sua jornada rumo à confiança total.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative bg-white border-2 rounded-xl p-8 shadow-lg card-hover ${
                product.popular ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-200'
              }`}
            >
              {product.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="mb-4">
                  <span className="text-4xl font-bold text-blue-600">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                  {product.original_price && (
                    <div className="text-sm text-gray-500">
                      <span className="line-through">R$ {product.original_price.toFixed(2).replace('.', ',')}</span>
                      <span className="ml-2 text-green-600 font-semibold">
                        {product.discount}% OFF
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => onBuyClick(product)}
                className="w-full h-12 text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                COMPRAR AGORA
              </Button>

              {product.popular && (
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center gap-2 text-sm text-green-600 font-semibold">
                    <Truck className="h-4 w-4" />
                    FRETE GRÁTIS
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-8 border-t border-gray-200"
        >
          <div className="flex items-center gap-2 text-gray-600">
            <Shield className="h-6 w-6 text-green-500" />
            <span className="font-semibold">Compra 100% Segura</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Truck className="h-6 w-6 text-blue-500" />
            <span className="font-semibold">Entrega Rápida</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Award className="h-6 w-6 text-purple-500" />
            <span className="font-semibold">Garantia de 30 Dias</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};