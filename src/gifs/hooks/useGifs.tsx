import  { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interface";


// const gifsCache: Record<string, Gif[]> = {};// utilizaremos el useREf

export const useGifs = () => {
  
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setpreviousTerms] = useState<string[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({}); // uso para useRef evita re-render

  const handleTermClicked = async (term: string) =>{
    // console.log({term});
    if(gifsCache.current[term]){
      setGifs(gifsCache.current[term])
      return;
    }
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
  };

  const handleSearch = async(query: string = '') => {

    query = query.trim().toLowerCase();
    
    if (query.length == 0) return;

    if(previousTerms.includes(query)) return;

    setpreviousTerms([query, ...previousTerms].splice(0,8));

    const gifs = await getGifsByQuery(query);
    
    // console.log({gifs});

    setGifs(gifs);

    gifsCache.current[query] = gifs;
    console.log(gifsCache.current);
  };

    return {
        //props
        gifs,
    
        //Methods
        handleSearch, 
        handleTermClicked,
        previousTerms,
    }
}
