
import { useState, useEffect } from 'react'
import './App.css'
import GameBoard from './GameBoard'
import confetti from 'canvas-confetti';

//Funtion för att räkna ut vinnaren, returnerar strin ('X' eller 'O') eller null
function calculateWinner(squares: Array<string | null>, boardSize: number, winLength: number):string|null {

  //loopar genom varje rad och kolumn(y & x)
  for ( let y = 0; y < boardSize; y++) {
    for (let x = 0; x < boardSize; x++) {
      const player = squares[y * boardSize + x];//kollar vilken symbol/spelare som är på rutan
      if (!player) continue;//hoppa över tom ruta

      //kolla i fyra olika riktningar(höger, vänster, diagonal höger ner, diagonal vänster ner)
      const directions = [
        [1, 0],
        [0, 1],
        [1, 1],
        [-1, 1]
      ];

      //kollar varje riktning
      for (const [dx, dy] of directions) {
        let count = 1;
        let nx = x;
        let ny = y;

        while (count < winLength) {
          nx += dx;
          ny += dy;


          if (nx < 0 || ny < 0 || nx >= boardSize || ny >= boardSize) break;//bryt om bräder är slut

          const nextIndex = ny * boardSize + nx;
          const nextSquare = squares[nextIndex];

          //om nästa ruta är av samma symbol, öka räknaren, annars bryt
          if (nextSquare === player) {
            count++;
          } else {
            break;
          }
        }

        //returnera player om count är mer eller lika med winlenght
        if (count >= winLength) {
          return player;
        }
      }
    }
  }
  return null;//om ingen vann returnera null.
}

function App() {
  const [boardSize, setBoardSize] = useState<number>(3);
  const [winLength, setWinLength] = useState<number>(3);
  const [squares, setSquares] = useState<Array<string | null>>(Array(boardSize * boardSize).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);

  //när boardSize eller winLength ändras återställs spelet/rutor töms
  useEffect(() => {
    setSquares(Array(boardSize * boardSize).fill(null));
    setIsXNext(true);
  }, [boardSize, winLength]);

  //funktion för att hantera klick i en ruta
  const handleClick = (index: number) => {
    if (squares[index] || calculateWinner(squares, boardSize, winLength)) return;//om den redan är ifylld eller någon redan vunnit så görs inget

    const nextSquares = [...squares];//spread syntax för att kopiera nuvarande rutor
    nextSquares[index] = isXNext ? 'X' : 'O';
    setSquares(nextSquares);
    setIsXNext(!isXNext);
  };

  //funktion för att starta om spelet
  const restart = () => {
    setSquares(Array(boardSize * boardSize).fill(null));//töm rutorna
    setIsXNext(true);//X börjar
  };

  //kollar om någon vunnit och sparar det till winner-variabeln
  const winner = calculateWinner(squares, boardSize, winLength);

  
  let status: string;
  if (winner) {
    status = `Vinnaren är ${winner}!`;
    confetti({
      particleCount: 150,
      spread: 60
    });
  } else if (squares.every(square => square !== null)) {
    status = 'Oavgjort!;'
  } else {
    status = `Det är din tur ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div>
      <h1>{winLength} I RAD</h1>
      <label>
        Välj storlek på spelbrädet
        <select value={boardSize} onChange={(e) => setBoardSize(Number(e.target.value))}
          style={{backgroundColor: '#b2e3baff', border: ' none', borderRadius: '4px', color: '#33773eff'}}
          >
          <option value={3}>3x3</option>
          <option value={4}>4x4</option>
          <option value={5}>5x5</option>
          <option value={6}>6x6</option>
        </select>
      </label>
      <br></br>

      <label>
        Hur många i rad för vinst?
        <select value={winLength} onChange={(e) => setWinLength(Number(e.target.value))}
          style={{backgroundColor: '#b2e3baff', border: 'none', borderRadius: '4px', color: '#33773eff'}}
          >
          {Array.from({length: boardSize -2}, (_, i) => i + 3).map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>

      <p>{status}</p>
      <GameBoard squares={squares} boardSize={boardSize} onClick={handleClick}/>
      <button onClick={() => restart()}>Starta om</button>
    </div>
  )
}

export default App
