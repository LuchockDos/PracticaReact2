import { useState } from "react"

export const Saludo = () => {
    const [input, setInput] = useState('')

    const onText = (e) => {
        setInput(e.target.value)
    }

  return (
    <>
        <input type="text" value={input} 
        placeholder="Ingresa tu nombre" 
        onChange={onText}/>
        <p>Hola, {input}</p>
    </>
  )
}
