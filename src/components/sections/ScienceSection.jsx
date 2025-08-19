import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Heart, Award } from 'lucide-react';

export const ScienceSection = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: "SUPER ABSORÇÃO BIOLÓGICA",
      description: "Nossa fórmula exclusiva garante máxima absorção dos nutrientes pelo organismo."
    },
    {
      icon: <Heart className="h-8 w-8 text-red-600" />,
      title: "PERMANÊNCIA E CRESCIMENTO",
      description: "Os resultados são permanentes e progressivos, com crescimento contínuo durante o tratamento."
    },
    {
      icon: <Award className="h-8 w-8 text-purple-600" />,
      title: "TECNOLOGIA AVANÇADA",
      description: "Tecnologia de ponta que potencializa os efeitos naturais de crescimento celular."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            A BOA NOTÍCIA? A GENÉTICA NÃO É SEU DESTINO FINAL.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            A ciência já provou que é possível estimular o crescimento natural do pênis através da ativação de células específicas responsáveis pelo desenvolvimento dos tecidos.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <img  
            alt="Comparação antes e depois do tratamento com Limcaps"
            className="w-full max-w-md h-auto rounded-lg shadow-xl"
           src="https://horizons-cdn.hostinger.com/136b01f1-bf3c-4401-bbcc-711e9458c017/30f5c297194e135b8815146aba5225de.jpg" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            A FÓRMULA QUE LIBERTA SEU POTENCIAL: LIMCAPS
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};