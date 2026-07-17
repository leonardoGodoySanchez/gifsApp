import { useEffect, useState, type KeyboardEvent } from "react";

interface Props{
    placeHolder?: string;
    
    onQuery: (query: string) => void;
}

export const CustomSearch = ({placeHolder='Buscar', onQuery}: Props) => {
  // pieza de estado que solo importa en searchbar
  const [query, setQuery] = useState('');
  
  
  /** UN EFECTO TIENWE QUE HACER UNA TAREA PUNTUAL */
  
  
  //cuando el query o callback cambie detona la function
  useEffect(() => {
    // console.log("hola desde eefcto");
    // onQuery(query);
    
    /** debounce:  */
    // implementacion de debounce para disparar la funcion cuando se deja de escribir
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 700);

    return () => {
      clearTimeout(timeoutId);
    };
    // return () => {
    //   console.log('funcion de limpieza');
    // };
  }, [query, onQuery]); //segundo argumento y dependencias que detona el effect

  //buscador
  const handleSearch = () => {
    onQuery(query);
    //setQuery(''); para dejarlo vacío al momento de apretar buscar 
  };

  //cuando apreta enter hace el llamado a la función
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if( event.key == 'Enter') {
      handleSearch();
    }
  };
  
  return (
    <div className="search-container">
      <input 
        type="text" 
        placeholder={placeHolder} 
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  )
}
