import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { FileText, Palette, Save } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';

export function SiteAdminPage() {

    const handleNotImplemented = () => {
        toast({
            title: "🚧 Em Desenvolvimento!",
            description: "Esta funcionalidade de edição ainda não foi implementada. Você poderá solicitá-la em breve!",
            variant: "default",
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <Toaster />
            <div className="fixed top-4 left-4 z-50">
                <Button asChild variant="outline" size="sm">
                    <Link to="/">← Voltar ao Site</Link>
                </Button>
            </div>
            <div className="max-w-7xl mx-auto pt-16">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg shadow-sm p-6 mb-6"
                >
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão do Site</h1>
                    <p className="text-gray-600">Altere as configurações e o conteúdo do seu site diretamente aqui.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center gap-4 mb-4">
                            <FileText className="h-8 w-8 text-blue-600" />
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Conteúdo do Site</h2>
                                <p className="text-gray-500">Edite textos, produtos, FAQ e mais.</p>
                            </div>
                        </div>
                        <textarea
                            className="w-full h-96 p-3 border rounded-md font-mono text-sm bg-gray-50"
                            defaultValue={"# Em breve, você poderá editar o content.yml aqui..."}
                            readOnly
                        />
                        <Button onClick={handleNotImplemented} className="mt-4 w-full flex items-center gap-2">
                            <Save className="h-4 w-4" />
                            Salvar Conteúdo
                        </Button>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <div className="flex items-center gap-4 mb-4">
                            <Palette className="h-8 w-8 text-purple-600" />
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Configurações Gerais</h2>
                                <p className="text-gray-500">Ajuste nome do site, cores e contatos.</p>
                            </div>
                        </div>
                        <textarea
                            className="w-full h-96 p-3 border rounded-md font-mono text-sm bg-gray-50"
                            defaultValue={"# Em breve, você poderá editar o config.yml aqui..."}
                            readOnly
                        />
                         <Button onClick={handleNotImplemented} className="mt-4 w-full flex items-center gap-2">
                            <Save className="h-4 w-4" />
                            Salvar Configurações
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}