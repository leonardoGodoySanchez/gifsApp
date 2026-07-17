import { useCounter } from "../hooks/useCounter"

export const MyCounterApp = () => {
 
    const {counter, handeAdd, handeSubstract, handeReset} = useCounter();

    // lógica creaca en un custom hook
    // const [counter, setCounter] = useState(5);

    //  const handeAdd = () => {
    //     setCounter( counter +1);
    //  };

    //  const handeSubstract = () => {
    //     setCounter( (prevState) => prevState -1);
    //  };

    //  const handeReset = () => {
    //     setCounter(5);
    //  };


    return  (
        <div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}
        >
            <h1> counter: {counter} </h1>
            <div style={{ display: 'flex', gap: '10px'}}>
                <button onClick={handeAdd}>+1</button>
                <button onClick={handeSubstract}>-1</button>
                <button onClick={handeReset}>Reset</button>
            </div>
        </div>
    )
}
