import { useState } from "react"

export const useCounter = (initialValue = 0) => {
    const [counter, setCounter] = useState(initialValue)

    const incrementar = () => setCounter(counter + initialValue)
    const decrementar = () => setCounter(counter - initialValue)
    const resetear = () => setCounter(0)

  return (
    {counter , incrementar, decrementar, resetear} 
  )
}
