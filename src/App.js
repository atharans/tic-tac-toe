import React, {useState} from "react";
import Board from './components/Board';
import './App.css';

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);             

  const winner = calculateWinner(board);

  function handleClick(index) {
    if (board[index] || winner) return;

    const newBoard = board.slice();
    if (isXNext) {
      newBoard[index] = "X";
    } else {
      newBoard[index] = "O";
    }
    setBoard(newBoard);
    setIsXNext(!isXNext);     
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  }

  function calculateWinner(squares) {
    const lines = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6],
    ];

    
    for (let i=0; i < lines.length; i++) {
      const [a,b,c] = lines[i];
      if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
    }
  }
  return null;
}

  let status;

  if (winner) {
    status = <span className="status winner">Winner: {winner}</span>;
  } else if (board.every(Boolean)) {
    status = <span className="status draw">It's a Draw!</span>;
  } else {
    if (isXNext) {
      status = <span className="status next-x">Next Player: X</span>;
    } else {
      status = <span className="status next-o">Next Player: O</span>;
    }
  }

  return (
    <div className="game">
      <h1>TIC TAC TOE</h1>
      <Board squares={board} onClick={handleClick} />

      <h2>{status}</h2>
      <button onClick={resetGame} className="reset-btn">Restart Game</button>
    </div>
  );

}