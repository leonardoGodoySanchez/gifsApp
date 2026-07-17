import { useState } from "react";

export const useCounter = (initialValue: number = 10) => {
  
    const [counter, setCounter] = useState(initialValue);

    const handeAdd = () => {
        setCounter( counter +1);
    };

    const handeSubstract = () => {
        setCounter( (prevState) => prevState -1);
    };

    const handeReset = () => {
        setCounter(initialValue);
    };

 
  return {
        // values
        counter,

        //Method - Actions
        handeAdd, 
        handeSubstract, 
        handeReset 
    }
}
