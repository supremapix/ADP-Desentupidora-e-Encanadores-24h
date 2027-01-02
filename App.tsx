
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import RegionPage from './pages/RegionPage';
import ServiceHydrojetting from './pages/ServiceHydrojetting';
import ServiceSeptic from './pages/ServiceSeptic';
import ServiceDetail from './pages/ServiceDetail';
import FAQPage from './pages/FAQPage';
import ImageGallery from './pages/ImageGallery';
import NotFound from './pages/NotFound';
import LegacyDesentupidora from './pages/LegacyDesentupidora';
import Glossario from './pages/Glossario';
import SitemapPage from './pages/SitemapPage';
import HubDesentupidora from './pages/HubDesentupidora';
import { CAIXA, PLUVIAL } from './data/leva7.js';
import { PIA } from './data/leva9.js';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const PageFrame: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { pathname } = useLocation();
  return <div id="main-content" tabIndex={-1} className={pathname === "/" ? "flex-grow" : "flex-grow adp-interior"}>{children}</div>;
};

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-lightGray">
          <Header />
          <PageFrame>
            <Routes>
              <Route path="/" element={<Home />} />
              
              {/* Serviços Específicos */}
              <Route path="/servicos/hidrojateamento" element={<ServiceHydrojetting />} />
              <Route path="/servicos/limpeza-de-fossa" element={<ServiceSeptic />} />
              
              {/* Galeria IA PRO */}
              <Route path="/galeria-ia" element={<ImageGallery />} />
              
              {/* Outros Serviços e SEO Local */}
              <Route path="/servicos/:id" element={<ServiceDetail />} />
              <Route path="/bairro/:slug" element={<RegionPage type="bairro" />} />
              <Route path="/cidade/:slug" element={<RegionPage type="cidade" />} />
              
              <Route path="/desentupidora-24-horas-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-urgente-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-perto-de-mim-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-esgoto-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-vaso-sanitario-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-ralo-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-caixa-de-gordura-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/quanto-custa-desentupidora-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-coluna-predial-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-condominio-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-limpa-fossa-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-com-hidrojateamento-em-curitiba" element={<HubDesentupidora />} />
              <Route path={`/${CAIXA}`} element={<HubDesentupidora />} />
              <Route path={`/${PLUVIAL}`} element={<HubDesentupidora />} />
              <Route path={`/${PIA}`} element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-tanque-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-mictorio-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-com-video-inspecao-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-de-rede-de-esgoto-predial-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-restaurante-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-hotel-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-escola-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-industria-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-academia-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-clinica-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-padaria-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/desentupidora-para-shopping-em-curitiba" element={<HubDesentupidora />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/glossario" element={<Glossario />} />
              <Route path="/mapa-do-site" element={<SitemapPage />} />
              <Route path="/desentupidora.html" element={<LegacyDesentupidora />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageFrame>
          <Footer />
          <FloatingButtons />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;

