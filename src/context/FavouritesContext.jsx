import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'hallownest-favourites';

const FavouritesContext = createContext(null);

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function FavouritesProvider({ children }) {
  const [items, setItems] = useState(readStored);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      return;
    }
  }, [items]);

  const toggle = useCallback((title, sectionId) => {
    setItems((current) =>
      current.some((item) => item.title === title)
        ? current.filter((item) => item.title !== title)
        : [...current, { title, sectionId: sectionId || 'wiki' }]
    );
  }, []);

  const value = useMemo(
    () => ({
      items,
      toggle,
      isFavourite: (title) => items.some((item) => item.title === title)
    }),
    [items, toggle]
  );

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) throw new Error('useFavourites must be used inside FavouritesProvider');
  return context;
}
