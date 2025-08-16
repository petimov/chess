import React from 'react'
import './Chessboard.css'
const verticalAxis = ['1', '2', '3', '4', '5', '6', '7', '8'];
const horizontalAxis = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',]

const Chessboard = () => {

    const board = [];

    for (let i; i < horizontalAxis.length; i++) {
        console.log(i)
        for (let j; j < verticalAxis.length; j++) {
            board.push(<span>{horizontalAxis[i]}</span>)
        }
    }

    return (
        <div className='chessboard'>
            {board}
        </div>
    )
}

export default Chessboard