import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Property } from "~/type";

type FavoriteContextType = {
  favorites: Property[];
  toggleFavorite: (property: Property) => void;
};

const FavoriteContext = createContext<FavoriteContextType | undefined>(
  undefined,
);

const FavoriteProvider = ({ children }: { children: ReactNode }) => {
  const [isRetrived, setIsRetrived] = useState(false);
  const [favorites, setFavorites] = useState<Property[]>([]);

  const toggleFavorite = (property: Property) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === property.id);
      return exists
        ? prev.filter((item) => item.id !== property.id)
        : [...prev, property];
    });
  };

  useEffect(() => {
    const getFavorites = JSON.parse(localStorage.getItem("favorite") ?? "[]");

    if (getFavorites) {
      setFavorites(getFavorites);
      setIsRetrived(true);
    }
  }, []);

  useEffect(() => {
    if (!isRetrived) return; //Don't save anything to localStorage until the saved favorites have been retrieved.
    localStorage.setItem("favorite", JSON.stringify(favorites));
  }, [favorites, isRetrived]);

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        toggleFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};

export default FavoriteProvider;

export function useFavorite() {
  const context = useContext(FavoriteContext);

  if (!context) {
    throw new Error("useFavorite must be used within FavoriteProvider");
  }

  return context;
}
