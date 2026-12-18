import { createContext, useContext, useState, type ReactNode } from 'react';

interface TranslationContextValue {
  showVi: boolean;
  toggleShowVi: () => void;
  setShowVi: (v: boolean) => void;
}

const TranslationContext = createContext<TranslationContextValue>({
  showVi: false,
  toggleShowVi: () => {},
  setShowVi: () => {},
});

export function TranslationProvider({
  children,
  resetSignal,
}: {
  children: ReactNode;
  resetSignal?: number;
}) {
  const [showVi, setShowVi] = useState(false);

  // When session is manually reset, reset back to English-first (no translation)
  const [lastSignal, setLastSignal] = useState(resetSignal);
  if (resetSignal !== lastSignal) {
    setLastSignal(resetSignal);
    setShowVi(false);
  }

  return (
    <TranslationContext.Provider
      value={{
        showVi,
        toggleShowVi: () => setShowVi((prev) => !prev),
        setShowVi,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}
