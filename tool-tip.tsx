'use client'
import React, { useState } from 'react'

interface TooltipProps {
  message: string
  children: React.ReactNode
}

function Tooltip({ message, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-sm rounded shadow-lg z-10 whitespace-nowrap">
          {message}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
        </div>
      )}
    </div>
  )
}

interface SquareProps {
  value: string | null
  onClick: () => void
  currentPlayer: 'X' | 'O'
  isDisabled: boolean
}

function Square({ value, onClick, currentPlayer, isDisabled }: SquareProps) {
  const tooltipMessage = value
    ? `Square occupied by ${value}`
    : isDisabled
    ? 'Game Over'
    : `Click to place ${currentPlayer}`

  return (
    <Tooltip message={tooltipMessage}>
      <button
        className="square w-16 h-16 bg-white border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 flex items-center justify-center text-2xl font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={onClick}
        disabled={isDisabled}
      >
        {value}
      </button>
    </Tooltip>
  )
}

interface BoardProps {
  squares: (string | null)[]
  onClick: (i: number) => void
  currentPlayer: 'X' | 'O'
  isGameOver: boolean 
}

function Board({ squares, onClick, currentPlayer, isGameOver }: BoardProps) {
  const renderSquare = (i: number) => (
    <Square
      key={i}
      value={squares[i]}
      onClick={() => onClick(i)}
      currentPlayer={currentPlayer}
      isDisabled={isGameOver || squares[i] !== null}
    />
  )

  return (
    <div className="grid grid-cols-3 gap-1 bg-gray-400 p-2 rounded-lg">
      {Array.from({ length: 9 }, (_, i) => renderSquare(i))}
    </div>
  )
}

function calculateWinner(squares: (string | null)[]): string | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ]

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

function Game() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const winner = calculateWinner(squares)
  const isDraw = squares.every(square => square !== null) && !winner
  const isGameOver = winner || isDraw
  const currentPlayer = xIsNext ? 'X' : 'O'

  const handleClick = (i: number) => {
    if (squares[i] || winner) return

    const newSquares = squares.slice()
    newSquares[i] = currentPlayer
    setSquares(newSquares)
    setXIsNext(!xIsNext)
  }

  const resetGame = () => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  const getStatusMessage = () => {
    if (winner) {
      return `Winner: ${winner}`
    } else if (isDraw) {
      return 'Game is a Draw'
    } else {
      return `Next player: ${currentPlayer}`
    }
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="mb-8">
        <Tooltip message="Tic-Tac-Toe Game - Click squares to play!">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 cursor-help">
            Tic-Tac-Toe
          </h1>
        </Tooltip>
        <div className="text-center">
          <Tooltip message={isGameOver ? "Game Over - Click Reset to play again" : "Current game status"}>
            <div className="text-xl font-semibold text-gray-700 mb-4">
              {getStatusMessage()}
            </div>
          </Tooltip>
        </div>
      </div>

      <Board
        squares={squares}
        onClick={handleClick}
        currentPlayer={currentPlayer}
        isGameOver={isGameOver}
      />

      <div className="mt-8">
        <Tooltip message="Start a new game">
          <button
            onClick={resetGame}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium"
          >
            Reset Game
          </button>
        </Tooltip>
      </div>

      <div className="mt-4 text-center text-sm text-gray-600 max-w-md">
        <p>Hover over squares to see tooltips!</p>
        <p>Tooltips show whose turn it is or if squares are occupied.</p>
      </div>
    </div>
  )
}

export default Game
