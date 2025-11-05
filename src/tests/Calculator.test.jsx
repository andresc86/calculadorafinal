import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { describe, it, expect } from 'vitest'
import Calculator from '../components/Calculator'

describe('Calculator component', () => {
  it('suma 2 + 3 = 5', () => {
    render(<Calculator />)
    fireEvent.change(screen.getByTestId('input-a'), { target: { value: '2' } })
    fireEvent.change(screen.getByTestId('input-b'), { target: { value: '3' } })
    fireEvent.change(screen.getByTestId('select-op'), { target: { value: '+' } })
    fireEvent.click(screen.getByTestId('btn-calc'))
    expect(screen.getByTestId('result')).toHaveTextContent('5')
  })

  it('maneja division por cero', () => {
    render(<Calculator />)
    fireEvent.change(screen.getByTestId('input-a'), { target: { value: '5' } })
    fireEvent.change(screen.getByTestId('input-b'), { target: { value: '0' } })
    fireEvent.change(screen.getByTestId('select-op'), { target: { value: '/' } })
    fireEvent.click(screen.getByTestId('btn-calc'))
    expect(screen.getByRole('alert')).toHaveTextContent('división por cero')
  })
})
