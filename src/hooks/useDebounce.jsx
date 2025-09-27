import {useRef,useEffect} from 'react'

function useDebounce(callback, delay) {

  const timeOutId = useRef(null);

  useEffect(() => {
    
  
    return () => {
      if (timeOutId) {
        clearTimeout(timeOutId.current)
      }
    }
  }, []);

  const debounceCallback = (...args) => {
    if (timeOutId.current) {
      clearTimeout(timeOutId.current);
    }

    timeOutId.current = setTimeout(() => {
      callback(...args)
    },delay)
  };
  
  return debounceCallback
}

export default useDebounce