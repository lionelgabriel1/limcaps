import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';

import { Toaster } from '@/components/ui/toaster';
import { OrderModal } from '@/components/OrderModal';
import { ConfirmationModal } from '@/components/ConfirmationModal';
import { useConfig } from '@/hooks/useConfig';

import { LandingPage } from '@/pages/LandingPage';
import { OrdersAdminPage } from '@/pages/OrdersAdminPage';
import { SiteAdminPage } from '@/pages/SiteAdminPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function App() {
  const { config, content, loading } = useConfig();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  const handleBuyClick = (product) => {
    setSelectedProduct(product);
    setIsOrderModalOpen(true);
  };

  const handleOrderSuccess = (order) => {
    setLastOrder(order);
    setIsOrderModalOpen(false);
    setIsConfirmationModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{config.site.title}</title>
        <meta name="description" content={config.site.description} />
        <meta property="og:title" content={config.site.title} />
        <meta property="og:description" content={config.site.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <Routes>
        <Route 
          path="/" 
          element={<LandingPage onBuyClick={handleBuyClick} />} 
        />
        <Route path="/admin" element={<SiteAdminPage />} />
        <Route path="/admin1" element={<OrdersAdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      
      <OrderModal 
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onSuccess={handleOrderSuccess}
        selectedProduct={selectedProduct}
        products={content.products}
      />
      
      <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        onClose={() => setIsConfirmationModalOpen(false)}
        order={lastOrder}
      />

      <Toaster />
    </>
  );
}

export default App;