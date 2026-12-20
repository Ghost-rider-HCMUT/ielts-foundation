import { createContext, useContext, type ReactNode } from 'react';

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
  showVi,
  onChangeShowVi,
}: {
  children: ReactNode;
  showVi: boolean;
  onChangeShowVi: (v: boolean) => void;
}) {
  return (
    <TranslationContext.Provider
      value={{
        showVi,
        toggleShowVi: () => onChangeShowVi(!showVi),
        setShowVi: onChangeShowVi,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}
