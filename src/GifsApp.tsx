import { GifsList } from "./gifs/components/GifsList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomHeader } from "./shared/components/CustomHeader";
import { CustomSearch } from "./shared/components/CustomSearch";
import { useGifs } from "./gifs/hooks/useGifs";

export const GifsApp = () => {

  const { handleSearch, handleTermClicked, previousTerms, gifs} = useGifs();// se ocupa el custom hook

  return (
    <>
        {/* header */}
        <CustomHeader title="Buscador de Gifs" description="Descubre y comparte el Gifs perfecto" />

        {/* search */}
        <CustomSearch 
          placeHolder="Buscar Gifs" 
          onQuery={handleSearch}
          />

        {/*Búsquedas previas - previouse searches*/}

        <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>

        {/* Gifs List */}
        <GifsList gifs={gifs} />
        
    </>
  )
};
