import { FavouriteContext } from "../context";

import { useLocalStorage } from "../hooks";

function FavouriteProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage("favourites", []);

  const addToFavourite = ( location, latitude, longitude) => {
      const exists = favourites.find(fav => fav.location === location);
    if (!exists) {
      setFavourites([
        ...favourites,
        {
          location, latitude, longitude
        }
      ])
    }
  };

  const removeFromFavourite = (location) => {
    const restFavourite = favourites.filter(fav => fav.location !== location);
    setFavourites(restFavourite)
  };
  return (
    <FavouriteContext.Provider value={{favourites,addToFavourite,removeFromFavourite}}>
      {children}
    </FavouriteContext.Provider>
  )
}

export default FavouriteProvider