
//typdefinition för props som komponenten tar emot
interface GameBoardProps {
    squares: Array<string | null>;
    onClick: (index: number) => void;
    boardSize: number;
}


export default function GameBoard({squares, onClick, boardSize}: GameBoardProps) {

    return (
        <div
            style={{display: 'grid', gridTemplateColumns: `repeat(${boardSize}, 100px)`, gap: '2px', justifyContent: 'center', margin: '10px'}}
        >
            {squares.map((value, index) => (
                <button
                    key={index}
                    onClick={() => onClick(index)}
                    style={{backgroundColor: '#eae1e4ff', color: 'seagreen', width: '100px', height: '100px', fontSize: '2rem'}}
                >
                    {value}
                </button>
            ))}
        </div>
    )
}