import { useState } from "react";
import { FavoritesContext } from "./FavoritesContext.js";

export default function FavoritesProvider({ children }) {

  const [favoriteIds, setFavoriteIds] = useState([]);

  function addFavorite(id) {
    setFavoriteIds(prev => 
      prev.includes(id) ? prev : [...prev, id]
    );
  }


  function removeFavorite(id) {
    setFavoriteIds(prev => prev.filter(x => x !== id));
  }

  const value = { favoriteIds, addFavorite, removeFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}