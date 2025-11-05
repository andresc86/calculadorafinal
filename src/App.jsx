import React from 'react'
import Calculator from './components/Calculator'

export default function App(){
  return (
    <div className="app">
      <header>
        <h1>Calculadora (Suma, Resta, Multiplicación, División)</h1>
      </header>
      <main>
        <Calculator />
      </main>
      <footer>
        <small>Proyecto educativo — Entrega única por grupo</small>
      </footer>
    </div>
  )
}
