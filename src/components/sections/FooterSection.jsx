import React from 'react';
import { Shield, Award } from 'lucide-react';

export const FooterSection = ({ config }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">{config.site.name}</p>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Transformando vidas através da ciência e inovação. Sua confiança é nossa missão.
          </p>
          
          <div className="flex justify-center items-center gap-8 mb-8">
            <div className="flex items-center gap-2 text-gray-400">
              <Shield className="h-5 w-5" />
              <span>Produto Certificado</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Award className="h-5 w-5" />
              <span>Garantia de Qualidade</span>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm">
              © 2025 {config.site.name}. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Este produto não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};