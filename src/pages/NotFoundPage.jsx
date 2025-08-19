import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function NotFoundPage() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center px-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-9xl font-bold text-blue-600">404</h1>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mt-4 mb-2">Página não encontrada</h2>
                <p className="text-gray-600 mb-8 max-w-md">
                    Ops! A página que você está procurando não existe. Pode ter sido movida ou removida.
                </p>
                <Button asChild size="lg">
                    <Link to="/">Voltar para a página inicial</Link>
                </Button>
            </motion.div>
        </div>
    );
}