import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Shield, Users, Clock } from 'lucide-react';

export const CtaSection = ({ config }) => {

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            NÃO DEIXE A INSEGURANÇA CONTROLAR SUA VIDA
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Milhares de homens já transformaram suas vidas com Limcaps. Agora é a sua vez!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 h-auto font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              QUERO AUMENTAR MEU PÊNIS
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Resultados em 30 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>+10.000 homens satisfeitos</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>100% natural e seguro</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};