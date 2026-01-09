"use client";

import { useState, useEffect } from 'react';

export type Language = 'en' | 'id';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Load language preference from localStorage
    const savedLanguage = localStorage.getItem('sakuscale-language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'id')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage: Language = language === 'en' ? 'id' : 'en';
    setLanguage(newLanguage);
    localStorage.setItem('sakuscale-language', newLanguage);
  };

  return {
    language,
    toggleLanguage,
    isEnglish: language === 'en',
    isIndonesian: language === 'id'
  };
}