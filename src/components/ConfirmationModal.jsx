import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export function ConfirmationModal({ isOpen, onClose, order }) {
  if (!isOpen || !order) return null;

  const formattedDate = new Date(order.deliveryDate).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const formattedPrice = `R$ ${order.product.price.toFixed(2).replace('.', ',')}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
          >
            <CheckCircle className="h-20 w-20 text-green-500 mb-4" />
          </motion.div>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Pedido Realizado!
          </DialogTitle>
        </DialogHeader>

        <div className="text-center text-gray-600 space-y-4 my-4">
          <p>
            Seu pedido foi confirmado com sucesso. Em breve, você receberá um contato por WhatsApp para confirmar a entrega.
          </p>
          <p className="font-semibold">
            Prepare-se para receber o entregador em <span className="text-blue-600">{formattedDate}</span> com o valor de <span className="text-blue-600">{formattedPrice}</span>.
          </p>
        </div>

        <Button
          onClick={onClose}
          className="w-full h-11 text-lg bg-blue-600 hover:bg-blue-700 text-white"
        >
          Fechar
        </Button>
      </DialogContent>
    </Dialog>
  );
}