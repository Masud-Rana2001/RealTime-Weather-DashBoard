import { useContext ,useState,useEffect} from 'react'
import { FavouriteContext } from '../../context';

import { WeatherContext } from '../../context';

import HeartIcon from '../../assets/heart.svg';
import RedHeartIcon from '../../assets/heart-red.svg';

function AddToFavourite() {
  const { favourites, addToFavourite, removeFromFavourite } = useContext(FavouriteContext);

     const { weatherData } = useContext(WeatherContext);
    const { latitude, location, longitude } = weatherData;
    

    const [isFav, setIsFav] = useState(false);



    useEffect(() => {
        const found = favourites.find(fav => fav.location === location);
        setIsFav(found)
    },[])


    
    const handleFavourite = () => {
      const found = favourites.find(fav => fav.location === location);
      if (!found) {
        addToFavourite(location, latitude, longitude)
      } else {
        removeFromFavourite(location)
      }
      setIsFav(!found)
    };
  return (
    <div className="md:col-span-2">
            <div className="flex items-center justify-end space-x-6">
              <button
                  onClick={() =>handleFavourite()}
                  
                    className="text-sm text-gray-100 md:text-base border  inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#6bacac]"
                    
                >
                    <span>{isFav ? "Remove from Favourite" : "Add to Favourite"}</span>

                    <img
                        src={ isFav ? RedHeartIcon : HeartIcon}
                        alt="heart"
                    />
                </button>
            </div>
        </div>
  )
}

export default AddToFavourite