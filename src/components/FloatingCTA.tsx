"use client";

import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { siteConfig } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { MessageCircle, ChevronUp, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function FloatingCTA() {
  const { language } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [currentLanguage, setCurrentLanguage] = useState(language);

  // Update component when language changes
  useEffect(() => {
    setCurrentLanguage(language);
  }, [language]);

  const content = {
    en: {
      title: "Free Consultation",
      subtitle: "Confused where to start? Let's discuss via WhatsApp.",
      button: "Chat Now",
      close: "Close"
    },
    id: {
      title: "Klaim Konsultasi Gratis",
      subtitle: "Bingung mulai dari mana? Mari diskusi santai via WhatsApp.",
      button: "Diskusi Ide Sekarang",
      close: "Tutup"
    }
  };

  const t = content[currentLanguage];

  const getWhatsAppLink = () => {
    const message = currentLanguage === 'en' 
      ? "Hi SakuScale! I saw your website and I'm interested in learning more about your digital marketing services. Can we schedule a free consultation?"
      : "Hi SakuScale! Saya lihat website kalian dan tertarik untuk tahu lebih lanjut tentang layanan digital marketing. Bisa kita jadwalkan konsultasi gratis?";
    
    return `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl shadow-lg transition-all duration-300 ${
        isExpanded ? 'w-80' : 'w-auto'
      }`}>
        {/* Collapsed State */}
        {!isExpanded && (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-3 p-4 text-black hover:bg-yellow-400 rounded-2xl transition-colors"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <Image
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ce25d242-7c1b-499d-9ad3-38fa670adfe5.png"
                alt="SakuScale Agent"
                width={40}
                height={40}
                className="rounded-full"
              />
            </div>
            <div className="text-left">
              <div className="font-semibold text-sm">{t.title}</div>
            </div>
            <ChevronUp size={20} className="text-black" />
          </button>
        )}

        {/* Expanded State */}
        {isExpanded && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Image
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a6212319-bd94-4a51-a2c9-4c5b845c3b5e.png"
                    alt="SakuScale Agent"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                </div>
                <div>
                  <div className="font-semibold text-black text-sm">{t.title}</div>
                  <div className="text-xs text-black/70">SakuScale Team</div>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-black/70 hover:text-black"
              >
                <ChevronDown size={20} />
              </button>
            </div>

            <p className="text-black text-sm mb-4 leading-relaxed">
              {t.subtitle}
            </p>

            <div className="space-y-2">
              <Button
                onClick={() => window.open(getWhatsAppLink(), '_blank')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                {t.button}
              </Button>
              
              <button
                onClick={() => setIsVisible(false)}
                className="w-full text-black/70 hover:text-black text-xs py-2"
              >
                {t.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}