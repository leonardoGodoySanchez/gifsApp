// import axios from "axios";
import type { GiphyResponse } from "../interfaces/giphy.response";
import type { Gif } from "../interfaces/gif.interface";
import { giphyApi } from "../api/giphy.api";

//asincrona porque vba al backend y trae lña data
export const getGifsByQuery = async(query: string): Promise<Gif[]> => {

    // const response = await axios.get<GiphyResponse>(
    const response = await giphyApi<GiphyResponse>(
        'search',
        // 'https://api.giphy.com/v1/gifs/search',
        {
            params: {
                q: query,
                limit: 10,
                // lang: 'es', ya se instanciaron en giphyApi
                // api_key: import.meta.env.VITE_GIPHY_API_KEY,
                // api_key: 'SFKiEQEl1d36peixTgkiar3E65eIE6hJ',
                //api key se utiliza con variabvles de entorno
            },
        }
    );

    // console.log(response.data);

    return response.data.data.map( (gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height),
    }));
};

//antiguo metodo no tan confiable, se cambia por axios
// fetch(
//     `https://api.giphy.com/v1/gifs/search?api_key=SFKiEQEl1d36peixTgkiar3E65eIE6hJ&q=${query}&limit=10&lang=en&bundle=messaging_non_clips`
// );