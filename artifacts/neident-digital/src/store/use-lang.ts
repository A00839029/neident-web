import { create } from 'zustand';

type Language = 'es' | 'en';

interface LangStore {
  lang: Language;
  toggleLang: () => void;
}

export const useLang = create<LangStore>((set) => ({
  lang: 'es', // Default to Spanish
  toggleLang: () => set((state) => ({ lang: state.lang === 'es' ? 'en' : 'es' })),
}));
