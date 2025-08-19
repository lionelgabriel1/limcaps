import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { useConfig } from '@/hooks/useConfig';
import { HeroSection } from '@/components/sections/HeroSection';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { ScienceSection } from '@/components/sections/ScienceSection';
import { ExpertSection } from '@/components/sections/ExpertSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { FooterSection } from '@/components/sections/FooterSection';

export function LandingPage({ onBuyClick }) {
  const { config, content, loading } = useConfig();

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

      <div className="min-h-screen bg-white">
        <main>
          <HeroSection content={content.hero} />
          <BenefitsSection />
          <ScienceSection />
          <ExpertSection />
          <ProductsSection products={content.products} onBuyClick={onBuyClick} />
          <TestimonialsSection />
          <FaqSection faq={content.faq} />
          <CtaSection config={config} />
        </main>

        <FooterSection config={config} />
        <Toaster />
      </div>
    </>
  );
}