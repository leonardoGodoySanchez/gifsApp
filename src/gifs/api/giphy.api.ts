//instancia de axios
import axios from "axios";

export const giphyApi = axios.create({
    baseURL: 'https://api.giphy.com/v1/gifs/',    //la base para todas las peticiones http quie salgan de esa api
    params: {
        lang: 'es',
        api_key: import.meta.env.VITE_GIPHY_API_KEY,
    }
})
