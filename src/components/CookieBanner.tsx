import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { configureAnalytics, COOKIE_CONSENT_KEY, trackEvent, trackPageView, updateAnalyticsConsent } from '../lib/analytics';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const openPreferences = () => setIsVisible(true);
    window.addEventListener('cout-cookie-preferences', openPreferences);
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => { clearTimeout(timer); window.removeEventListener('cout-cookie-preferences', openPreferences); };
    }
    return () => window.removeEventListener('cout-cookie-preferences', openPreferences);
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'all');
    updateAnalyticsConsent(true);
    configureAnalytics();
    trackPageView(`${window.location.pathname}${window.location.search}${window.location.hash}`, document.title);
    trackEvent('cookie_consent_update', {
      consent_type: 'all',
      analytics_storage: true
    });
    setIsVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'essential');
    updateAnalyticsConsent(false);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[100] border-t border-slate-200 bg-white p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex-1 pr-8">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Nós valorizamos sua privacidade
                </h3>
                <button 
                  onClick={handleAcceptEssential}
                  className="text-slate-400 hover:text-slate-600 md:hidden dark:hover:text-slate-200"
                  aria-label="Fechar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Utilizamos cookies essenciais para funcionamento do site e, com sua autorização, cookies de análise para entender navegação, páginas acessadas e conversões. 
                Ao clicar em "Aceitar todos", você autoriza o uso de cookies analíticos. 
                Para mais informações, consulte nossa <Link to="/cookies" className="font-medium text-[#b91c42] hover:underline">Política de Cookies</Link> e <Link to="/privacy" className="font-medium text-[#b91c42] hover:underline">Política de Privacidade</Link>.
              </p>
            </div>
            
            <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
              <button
                onClick={handleAcceptEssential}
                className="whitespace-nowrap rounded-xl border border-slate-200 bg-transparent px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Apenas Essenciais
              </button>
              <button
                onClick={handleAcceptAll}
                className="whitespace-nowrap rounded-xl bg-[#fd3661] px-6 py-3 text-sm font-semibold text-[#050505] shadow-lg shadow-[#fd3661]/20 transition-all hover:bg-red-600 hover:shadow-[#fd3661]/40 active:scale-95"
              >
                Aceitar Todos
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
