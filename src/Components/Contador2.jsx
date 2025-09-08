import { useCounter } from "../hooks/useCounter";


export const Contador2 = ({initialValue}) => {
    const { counter, incrementar, decrementar, resetear } = useCounter(initialValue);

    return (
        <>
        <h1>Contador: {counter}</h1>
            <button onClick={incrementar}>+1</button>
            <button onClick={decrementar}>-1</button>
            <button onClick={resetear}>Reset</button>
    </>

  )
}
