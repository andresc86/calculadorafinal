import React, { useState } from 'react'

export default function Calculator(){
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState('+')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  function parseNumber(value){
    if(value === '') return null
    const n = Number(value.toString().replace(',', '.'))
    return Number.isFinite(n) ? n : null
  }

  function compute(){
    setError(null)
    const n1 = parseNumber(a)
    const n2 = parseNumber(b)
    if(n1 === null || n2 === null){
      setResult(null)
      setError('Ingrese ambos números válidos')
      return
    }

    let r
    switch(op){
      case '+': r = n1 + n2; break
      case '-': r = n1 - n2; break
      case '*': r = n1 * n2; break
      case '/':
        if(n2 === 0){
          setError('Error: división por cero')
          setResult(null)
          return
        }
        r = n1 / n2; break
      default:
        setError('Operación desconocida')
        return
    }
    setResult(Number.isInteger(r) ? r : Number.parseFloat(r.toFixed(6)))
  }

  function clearAll(){
    setA('')
    setB('')
    setOp('+')
    setResult(null)
    setError(null)
  }

  return (
    <section className="calculator">
      <div className="inputs">
        <label>
          Número A
          <input data-testid="input-a" value={a} onChange={e=>setA(e.target.value)} placeholder="0" />
        </label>
        <label>
          Número B
          <input data-testid="input-b" value={b} onChange={e=>setB(e.target.value)} placeholder="0" />
        </label>
        <label>
          Operación
          <select data-testid="select-op" value={op} onChange={e=>setOp(e.target.value)}>
            <option value="+">Suma (+)</option>
            <option value="-">Resta (-)</option>
            <option value="*">Multiplicación (*)</option>
            <option value="/">División (/)</option>
          </select>
        </label>
      </div>

      <div className="actions">
        <button data-testid="btn-calc" onClick={compute}>Calcular</button>
        <button data-testid="btn-clear" onClick={clearAll} type="button">Limpiar</button>
      </div>

      <div className="output">
        {error && <div role="alert" className="error">{error}</div>}
        {result !== null && !error && (
          <div className="result" data-testid="result">Resultado: {result}</div>
        )}
      </div>
    </section>
  )
}
